import React, { useEffect, useRef } from 'react';
import Matter from 'matter-js';

interface PhysicsContainerProps {
  children: React.ReactNode;
  gravityActive: boolean;
  resetTrigger: number;
}

export default function PhysicsContainer({
  children,
  gravityActive,
  resetTrigger,
}: PhysicsContainerProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const engineRef = useRef<Matter.Engine | null>(null);
  const runnerRef = useRef<Matter.Runner | null>(null);
  const bodiesRef = useRef<{ body: Matter.Body; element: HTMLElement; initialRect: DOMRect }[]>([]);
  const animationFrameRef = useRef<number | null>(null);

  useEffect(() => {
    if (!gravityActive) {
      cleanupPhysics();
      return;
    }

    const container = containerRef.current;
    if (!container) return;

    // Wait a brief tick to ensure all child rendering and layout calculations are stable
    const initTimeout = setTimeout(() => {
      initializePhysics(container);
    }, 100);

    return () => {
      clearTimeout(initTimeout);
      cleanupPhysics();
    };
  }, [gravityActive, resetTrigger]);

  const initializePhysics = (container: HTMLElement) => {
    // 1. Create Engine
    const engine = Matter.Engine.create({
      gravity: { y: 1.2, scale: 0.001 },
    });
    engineRef.current = engine;

    const w = container.clientWidth;
    const h = container.clientHeight || 500;

    // 2. Select child physics nodes
    const elements = container.querySelectorAll<HTMLElement>('.physics-element');
    if (elements.length === 0) return;

    const bodiesList: { body: Matter.Body; element: HTMLElement; initialRect: DOMRect }[] = [];
    const containerRect = container.getBoundingClientRect();

    // 3. Create bodies matching elements
    elements.forEach((el, index) => {
      const elRect = el.getBoundingClientRect();
      const width = elRect.width;
      const height = elRect.height;

      // Position relative to the container
      const x = elRect.left - containerRect.left + width / 2;
      const y = elRect.top - containerRect.top + height / 2;

      // Create Matter body
      const body = Matter.Bodies.rectangle(x, y, width, height, {
        restitution: 0.5, // bouncy
        friction: 0.1,
        frictionAir: 0.02,
        density: 0.001,
        label: `card-${index}`,
      });

      // Style element for absolute physics positioning
      // Save initial styling in dataset so we can restore it later
      el.dataset.origStyle = el.getAttribute('style') || '';
      el.style.position = 'absolute';
      el.style.width = `${width}px`;
      el.style.height = `${height}px`;
      el.style.left = '0px';
      el.style.top = '0px';
      el.style.margin = '0px';
      el.style.transformOrigin = 'center center';
      el.classList.add('gravity-active');

      bodiesList.push({ body, element: el, initialRect: elRect });
      Matter.World.add(engine.world, body);
    });

    bodiesRef.current = bodiesList;

    // 4. Create Boundaries (Walls & Floor)
    const wallThickness = 100;
    const floor = Matter.Bodies.rectangle(w / 2, h + wallThickness / 2, w * 2, wallThickness, { isStatic: true });
    const ceiling = Matter.Bodies.rectangle(w / 2, -wallThickness / 2, w * 2, wallThickness, { isStatic: true });
    const leftWall = Matter.Bodies.rectangle(-wallThickness / 2, h / 2, wallThickness, h * 2, { isStatic: true });
    const rightWall = Matter.Bodies.rectangle(w + wallThickness / 2, h / 2, wallThickness, h * 2, { isStatic: true });

    Matter.World.add(engine.world, [floor, ceiling, leftWall, rightWall]);

    // 5. Add Mouse Drag Constraint
    const mouse = Matter.Mouse.create(container);
    // Align mouse events for absolute container mapping
    mouse.element.removeEventListener('mousewheel', (mouse as any).mousewheel);
    mouse.element.removeEventListener('DOMMouseScroll', (mouse as any).mousewheel);

    const mouseConstraint = Matter.MouseConstraint.create(engine, {
      mouse: mouse,
      constraint: {
        stiffness: 0.1,
        render: { visible: false },
      },
    });

    Matter.World.add(engine.world, mouseConstraint);

    // Keep scroll working when clicking inside the physics container
    if ((mouseConstraint.mouse as any).element) {
      ((mouseConstraint.mouse as any).element).removeEventListener('mousedown', (mouseConstraint.mouse as any).mousedown);
      ((mouseConstraint.mouse as any).element).removeEventListener('touchstart', (mouseConstraint.mouse as any).mousedown);
    }
    
    // Add custom mouse listeners that only trigger drag if clicking a card
    const handleMouseDown = (e: MouseEvent | TouchEvent) => {
      const pageX = 'touches' in e ? e.touches[0].clientX : e.clientX;
      const pageY = 'touches' in e ? e.touches[0].clientY : e.clientY;
      const rect = container.getBoundingClientRect();
      const mouseX = pageX - rect.left;
      const mouseY = pageY - rect.top;

      // Check if mouse hits any card
      const clickedBody = bodiesList.find(b => {
        return Matter.Bounds.contains(b.body.bounds, { x: mouseX, y: mouseY });
      });

      if (clickedBody) {
        // Prevent scrolling if dragging cards
        if (e.cancelable) e.preventDefault();
        (mouseConstraint as any).body = clickedBody.body;
        clickedBody.element.classList.add('dragging');
      }
    };

    const handleMouseUp = () => {
      bodiesList.forEach(b => b.element.classList.remove('dragging'));
      (mouseConstraint as any).body = null;
    };

    container.addEventListener('mousedown', handleMouseDown, { passive: false });
    container.addEventListener('touchstart', handleMouseDown, { passive: false });
    window.addEventListener('mouseup', handleMouseUp);
    window.addEventListener('touchend', handleMouseUp);

    // Save cleanup references
    (container as any)._physicsHandlers = { handleMouseDown, handleMouseUp };

    // 6. Run Engine simulation loop
    const runner = Matter.Runner.create();
    Matter.Runner.run(runner, engine);
    runnerRef.current = runner;

    // 7. Tick Update loop for DOM sync
    const updateDOM = () => {
      bodiesList.forEach(({ body, element }) => {
        const x = body.position.x;
        const y = body.position.y;
        const angle = body.angle;
        // Translate by center offset of the box model
        const width = element.offsetWidth;
        const height = element.offsetHeight;
        element.style.transform = `translate3d(${x - width / 2}px, ${y - height / 2}px, 0px) rotate(${angle}rad)`;
      });
      animationFrameRef.current = requestAnimationFrame(updateDOM);
    };

    updateDOM();
  };

  const cleanupPhysics = () => {
    // Cancel tick updates
    if (animationFrameRef.current) {
      cancelAnimationFrame(animationFrameRef.current);
      animationFrameRef.current = null;
    }

    // Stop runner
    if (runnerRef.current) {
      Matter.Runner.stop(runnerRef.current);
      runnerRef.current = null;
    }

    // Clear world
    if (engineRef.current) {
      Matter.World.clear(engineRef.current.world, false);
      Matter.Engine.clear(engineRef.current);
      engineRef.current = null;
    }

    // Restore elements back to original style
    bodiesRef.current.forEach(({ element }) => {
      element.classList.remove('gravity-active', 'dragging');
      const origStyle = element.dataset.origStyle;
      if (origStyle !== undefined) {
        element.setAttribute('style', origStyle);
      } else {
        element.removeAttribute('style');
      }
    });

    // Remove event listeners
    const container = containerRef.current;
    if (container && (container as any)._physicsHandlers) {
      const { handleMouseDown, handleMouseUp } = (container as any)._physicsHandlers;
      container.removeEventListener('mousedown', handleMouseDown);
      container.removeEventListener('touchstart', handleMouseDown);
      window.removeEventListener('mouseup', handleMouseUp);
      window.removeEventListener('touchend', handleMouseUp);
      delete (container as any)._physicsHandlers;
    }

    bodiesRef.current = [];
  };

  // Adjust container height when gravity is active to fit falling cards
  return (
    <div
      ref={containerRef}
      className={`w-full relative transition-all duration-300 ${
        gravityActive ? 'min-h-[550px] border border-dashed border-cyan-500/20 rounded-xl bg-black/20 p-4' : ''
      }`}
    >
      {children}
    </div>
  );
}

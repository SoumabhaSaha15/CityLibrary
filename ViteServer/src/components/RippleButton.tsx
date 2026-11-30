import React, { forwardRef, useImperativeHandle } from "react";
import { useRipple } from "use-ripple-hook";

type RippleButtonProps = React.ComponentPropsWithoutRef<"button">;

const RippleButton = forwardRef<HTMLButtonElement, RippleButtonProps>(
  ({ children, onPointerDown, ...props }, forwardedRef) => {
    const [rippleRef, rippleHandler] = useRipple<HTMLButtonElement>({
      color: "currentColor",
      timingFunction: "ease-in-out",
    });

    useImperativeHandle(forwardedRef, () => rippleRef.current as HTMLButtonElement, [rippleRef]);

    return (
      <button
        {...props}
        ref={rippleRef}
        onPointerDown={(e) => {
          rippleHandler(e);
          onPointerDown?.(e);
        }}
      >
        {children}
      </button>
    );
  },
);

RippleButton.displayName = "RippleButton";

export default RippleButton;

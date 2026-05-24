import { ReactNode } from "react";

interface ConditionalWrapperProps extends React.PropsWithChildren {
  condition: boolean;
  wrapper: (children: ReactNode) => ReactNode;
}

export const ConditionalWrapper = ({
  condition,
  wrapper,
  children,
}: ConditionalWrapperProps) =>
  condition ? <>{wrapper(children)}</> : <>{children}</>;

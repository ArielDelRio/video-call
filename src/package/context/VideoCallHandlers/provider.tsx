import { VideoCallHandlersContext } from "./context";
import { Handlers } from "./types";

interface VideoCallHandlersProviderProps extends React.PropsWithChildren {
  handlers?: Handlers;
}

export const VideoCallHandlersProvider = ({
  children,
  handlers,
}: VideoCallHandlersProviderProps) => {
  return (
    <VideoCallHandlersContext.Provider value={handlers || {}}>
      {children}
    </VideoCallHandlersContext.Provider>
  );
};

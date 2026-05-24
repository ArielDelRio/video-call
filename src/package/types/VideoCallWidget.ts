export interface VideoCallWidgetHandlers {
  onCreateSession: (data: {
    sessionName: string;
    sessionPasscode: string;
  }) => Promise<void>;
  onJoinSession: (data: {
    sessionName: string;
    sessionPasscode: string;
  }) => Promise<void>;
}

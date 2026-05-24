import {
  ActiveMediaFailedCode,
  ActiveSpeaker,
  AudioChangeAction,
  ChatPrivilege,
  CommandChannelMsg,
  ConnectionState,
  LeaveAudioSource,
  MutedSource,
  PassiveStopShareReason,
  VideoActiveState,
  VideoCapturingState,
  type ConnectionChangePayload,
  type ParticipantPropertiesPayload,
  type VideoClient,
} from "@zoom/videosdk";

import { type Dispatch } from "react";
import type { Action, State } from "../types";
import { INITIAL_STATE } from "../constants";

export class ZoomEventHandler {
  constructor(
    private client: typeof VideoClient,
    private dispatch: Dispatch<Action>,
    private getState: () => State
  ) {}

  private getEventHandlers(): Record<string, (...args: any[]) => void> {
    return {
      "connection-change": this.onConnectionChange,
      "user-added": this.onUserAdded,
      "user-removed": this.onUserRemoved,
      "user-updated": this.onUserUpdated,
      "device-change": this.onDeviceChange,
      "device-permission-change": this.onDevicePermissionChange,
      "active-media-failed": this.onActiveMediaFailed,
      "current-audio-change": this.onCurrentAudioChange,
      "auto-play-audio-failed": this.onAutoPlayAudioFailed,
      "video-aspect-ratio-change": this.onVideoAspectRatioChange,
      "video-capturing-change": this.onVideoCapturingChange,
      "network-quality-change": this.onNetworkQualityChange,
      "peer-video-state-change": this.onPeerVideoStateChange,
      "video-active-change": this.onVideoActiveChange,
      "host-ask-unmute-audio": this.onHostAskUnmuteAudio,
      "active-speaker": this.onActiveSpeaker,
      "current-audio-level-change": this.onCurrentAudioLevelChange,
      "passively-stop-share": this.onPassivelyStopShare,
      "active-share-change": this.onActiveShareChange,
      "peer-share-state-change": this.onPeerShareStateChange,
      "command-channel-status": this.onCommandChannelStatus,
      "command-channel-message": this.onCommandChannelMessage,
      "chat-privilege-change": this.onChatPrivilegeChange,
    };
  }

  private syncDeviceState = () => {
    console.log("Syncing device state...");

    const stream = this.client.getMediaStream();
    const cameras = stream.getCameraList();
    const microphones = stream.getMicList();
    const audioSpeakers = stream.getSpeakerList();
    const activeCamera = stream.getActiveCamera();
    const activeMic = stream.getActiveMicrophone();
    const activeSpeaker = stream.getActiveSpeaker();

    const backCamera = cameras.find(
      (camera) =>
        camera.label.toLowerCase().includes("back") ||
        camera.label.toLowerCase().includes("rear")
    );

    this.dispatch({
      type: "SET_DEVICE",
      payload: {
        stream,
        cameras,
        backCamera,
        microphones,
        audioSpeakers,
        activeCamera,
        activeMic,
        activeSpeaker,
      },
    });
  };

  private endSession = () => {
    console.log("Ending session...");
    this.dispatch({ type: "SET_SESSION", payload: INITIAL_STATE.session });
    this.dispatch({ type: "SET_DEVICE", payload: INITIAL_STATE.device });
    this.dispatch({
      type: "SET_CONNECTION",
      payload: INITIAL_STATE.connection,
    });
    this.dispatch({
      type: "SET_PARTICIPANTS",
      payload: INITIAL_STATE.participants,
    });
    this.dispatch({
      type: "SET_ACTIVE_SPEAKERS",
      payload: INITIAL_STATE.activeSpeakers,
    });
    this.dispatch({
      type: "SET_VIEW_MODE",
      payload: INITIAL_STATE.viewMode,
    });
    this.dispatch({
      type: "SET_CURRENT_PARTICIPANT",
      payload: INITIAL_STATE.currentParticipant,
    });
    this.dispatch({
      type: "SET_NOTIFICATION",
      payload: INITIAL_STATE.notification,
    });
    this.dispatch({
      type: "SET_DEVICE_PERMISSION",
      payload: INITIAL_STATE.devicePermission,
    });
    this.dispatch({
      type: "SET_COMMAND_CHANNEL",
      payload: INITIAL_STATE.commandChannel,
    });
    this.dispatch({
      type: "SET_CONTACT",
      payload: INITIAL_STATE.contact,
    });
  };

  public subscribeToEvents = () => {
    const eventHandlers = this.getEventHandlers();
    Object.entries(eventHandlers).forEach(([eventName, handler]) => {
      this.client.on(eventName, handler);
      console.log(
        `Subscribed to event: ${eventName} with handler`,
        handler.name
      );
    });
  };

  public unsubscribeFromEvents = () => {
    const eventHandlers = this.getEventHandlers();

    Object.entries(eventHandlers).forEach(([eventName, handler]) => {
      this.client.off(eventName, handler);
    });
  };

  // Event handlers
  private onConnectionChange = (payload: ConnectionChangePayload) => {
    console.log("EVENT: onConnectionChange", payload);
    if (payload.state === ConnectionState.Closed) {
      /**
       * Session ended by the host or the SDK kicked the user from the session
       * (use `payload.reason` to see why the SDK kicked the user).
       **/

      const { events } = this.getState();

      if (events.onEndSession) {
        events.onEndSession(payload.reason);
      }

      this.dispatch({ type: "SET_CONNECTION", payload });
      this.endSession();
    } else if (payload.state === ConnectionState.Reconnecting) {
      /**
       * The client-side connection to the server was lost (e.g., when driving through a tunnel) and will attempt to reconnect for a few minutes.
       * Alternatively, if the user joins or leaves a subsession, use `payload.subsessionName` to retrieve the subsession name.
       */
      console.log("Reconnecting to session:", { payload });
      this.dispatch({ type: "SET_CONNECTION", payload });
    } else if (payload.state === ConnectionState.Connected) {
      /**
       * SDK connected the session successfully.
       */
      console.log("Connected to session:", { payload });

      this.syncDeviceState();
      this.dispatch({ type: "SET_CONNECTION", payload });
    } else if (payload.state === ConnectionState.Fail) {
      /**
       * SDK join session failed, use `payload.errorCode` and `payload.reason` to find out why.
       */

      const { events } = this.getState();

      if (events.onEndSession) {
        events.onEndSession(payload.reason);
      }

      console.error("Failed to connect to session:", { payload });
      this.dispatch({ type: "SET_CONNECTION", payload });
      this.endSession();
    }
  };

  private onUserAdded = (payload: Array<ParticipantPropertiesPayload>) => {
    console.log("EVENT: onUserAdded", payload);
    payload.forEach((item) => {
      console.log(`${item.userId} joined the session.`);
    });
    this.dispatch({
      type: "SET_PARTICIPANTS",
      payload: this.client.getAllUser(),
    });
    /**
     * If you don't need to track individual users and just want the latest user list,
     * call `client.getAllUser()` within these callbacks.
     */
  };

  private onUserRemoved = (payload: Array<ParticipantPropertiesPayload>) => {
    console.log("EVENT: onUserRemoved", payload);
    payload.forEach((item) => {
      console.log(`${item.userId} left the session.`);
    });

    const { viewMode } = this.getState();

    if (viewMode.mode === "speaker" || viewMode.mode === "fullscreen") {
      if (payload.some((user) => viewMode.activeSpeaker === user.userId)) {
        this.dispatch({
          type: "SET_VIEW_MODE",
          payload: { mode: "grid", activeSpeaker: undefined },
        });
      }
    }

    this.dispatch({
      type: "SET_PARTICIPANTS",
      payload: this.client.getAllUser(),
    });
    /**
     * If you don't need to track individual users and just want the latest user list,
     * call `client.getAllUser()` within these callbacks.
     */
  };

  private onUserUpdated = (payload: Array<ParticipantPropertiesPayload>) => {
    console.log("EVENT: onUserUpdated", payload);
    payload.forEach((item) => {
      console.log(`${item.userId} properties were updated.`);
    });
    this.dispatch({
      type: "SET_PARTICIPANTS",
      payload: this.client.getAllUser(),
    });

    // Set the current participant if the updated user is the current user
    const currentUser = this.client.getCurrentUserInfo();
    if (payload.some((user) => user.userId === currentUser?.userId)) {
      this.dispatch({
        type: "SET_CURRENT_PARTICIPANT",
        payload: this.client.getCurrentUserInfo(),
      });
    }

    /**
     * If you don't need to track individual users and just want the latest user list,
     * call `client.getAllUser()` within these callbacks.
     */
  };

  private onDeviceChange = () => {
    console.log("EVENT: onDeviceChange");
    /**
     * If your UI provides a device selection list, update it with the new data.
     */
    this.syncDeviceState();
  };

  private onDevicePermissionChange = (payload: {
    name: "microphone" | "camera";
    state: "denied" | "granted" | "prompt";
  }) => {
    console.log("EVENT: onDevicePermissionChange", payload);
    const { name, state } = payload;

    if (state === "denied") {
      /**
       * Show a prompt guiding users to grant permission.
       */
      this.dispatch({
        type: "SET_NOTIFICATION",
        payload: {
          message: `Please grant ${name} permission in your browser settings.`,
          type: "warning",
        },
      });
    }

    this.dispatch({
      type: "SET_DEVICE_PERMISSION",
      payload: {
        microphone: {
          state: name === "microphone" ? state : "prompt",
        },
        camera: {
          state: name === "camera" ? state : "prompt",
        },
      },
    });
  };

  private onActiveMediaFailed = (payload: {
    code: ActiveMediaFailedCode;
    message: string;
    type: "audio" | "video" | "sharing";
  }) => {
    console.log("EVENT: onActiveMediaFailed", payload);
    const { code, message, type } = payload;
    const {
      MicrophoneMuted,
      AudioStreamMuted,
      AudioPlaybackInterrupted,
      CameraPermissionReset,
      MicrophonePermissionReset,
      VideoStreamMuted,
    } = ActiveMediaFailedCode;
    if (
      [
        CameraPermissionReset,
        MicrophonePermissionReset,
        MicrophoneMuted,
      ].includes(code)
    ) {
      /**
       * Guide the user to grant the camera/microphone permission.
       * For example, display a modal directing them to the settings page.
       */
      console.log("Active media failed:", code, message, type);
      this.dispatch({
        type: "SET_NOTIFICATION",
        payload: {
          message:
            "Please check your browser settings to grant camera/microphone permissions.",
          type: "error",
        },
      });
    } else if (
      [AudioStreamMuted, AudioPlaybackInterrupted, VideoStreamMuted].includes(
        code
      )
    ) {
      /**
       * Prompt the user to click anywhere on the page to resume audio playback.
       * For example, use a toast notification.
       */
      console.log("Active media failed:", code, message, type);
      this.dispatch({
        type: "SET_NOTIFICATION",
        payload: {
          message:
            "Please click anywhere on the page to resume audio playback.",
          type: "info",
        },
      });
    } else {
      /**
       * Display a modal notifying the user of the stream failure,
       * using `message` as a description, along with a button to refresh the page.
       */
      console.log("Active media failed:", code, message, type);
      this.dispatch({
        type: "SET_NOTIFICATION",
        payload: {
          message:
            "An error occurred with the media stream. Please refresh the page.",
          type: "error",
        },
      });
    }
  };

  private onCurrentAudioChange = (payload: {
    action: AudioChangeAction;
    type?: "phone" | "computer";
    source?: MutedSource | LeaveAudioSource;
  }) => {
    console.log("EVENT: onCurrentAudioChange", payload);

    const { action, source } = payload;
    if (action === AudioChangeAction.Leave) {
      if (
        source === LeaveAudioSource.EndedBySystem ||
        source === LeaveAudioSource.MicrophoneError
      ) {
        /**
         * Display a message to the user that the audio has ended due to a system error or microphone error.
         */
        this.dispatch({
          type: "SET_NOTIFICATION",
          payload: {
            message:
              "Audio has ended due to a system error or microphone error. Please check your device settings.",
            type: "error",
          },
        });
      }
    } else if (action === AudioChangeAction.Muted) {
      if (
        source === MutedSource.PassiveByMuteOne ||
        source === MutedSource.PassiveByMuteAll
      ) {
        /**
         * Display a message to the user that the audio has been muted by the host.
         */
        this.dispatch({
          type: "SET_NOTIFICATION",
          payload: {
            message: "Audio has been muted by the host.",
            type: "info",
          },
        });
      }
    }
  };

  private onAutoPlayAudioFailed = () => {
    /**
     * Prompt the user to click anywhere on the page to resume audio playback.
     * For example, display a toast notification with guidance.
     */
    console.log("EVENT: onAutoPlayAudioFailed");
    this.dispatch({
      type: "SET_NOTIFICATION",
      payload: {
        message:
          "Auto-play audio failed. Please click anywhere on the page to resume audio playback.",
        type: "info",
      },
    });
  };

  private onVideoAspectRatioChange = (payload: {
    userId: number;
    aspectRatio: number;
  }) => {
    /**
     * This event is only triggered when the render aspect ratio differs from the sending aspect ratio,
     * so it is not expected to fire frequently.
     */
    console.log("EVENT: onVideoAspectRatioChange", payload);
    const { userId, aspectRatio } = payload;
    /**
     * Locate the corresponding video-player element.
     * This example uses a query selector; in production, you might maintain a map of user IDs to video-player elements.
     */

    console.log(
      `Video aspect ratio changed for user ${userId}: ${aspectRatio}`
    );
    // const videoPlayerElement = document.querySelector(
    //   `video-player[node-id="${userId}"]`
    // ) as HTMLElement | null;
    // if (videoPlayerElement) {
    //   videoPlayerElement.style.aspectRatio = `${aspectRatio}`;
    // }
  };

  private onVideoCapturingChange = (_payload: {
    state: VideoCapturingState;
  }) => {
    /**
     * `state`: 'Capturing' or 'Stopped'
     * If the state is 'Stopped', it means the camera is not capturing video.
     */
  };

  private onNetworkQualityChange = (payload: {
    userId: number;
    type: "uplink" | "downlink";
    level: number;
  }) => {
    console.log("EVENT: onNetworkQualityChange", payload);
    /**
     * `type`: 'uplink' or 'downlink'
     * `level`: numeric value where:
     *      0,1 = poor quality,
     *      2 = normal,
     *      3,4,5 = good quality.
     */
    const { userId, type, level } = payload;
    /**
     * We recommend using a cellular signal-style icon to represent the network quality visually.
     */
    console.log(`User ${userId} ${type} network quality changed to ${level} `);
  };

  private onPeerVideoStateChange = (payload: {
    action: "Start" | "Stop";
    userId: number;
  }) => {
    console.log("EVENT: onPeerVideoStateChange", payload);
  };

  private onVideoActiveChange = (payload: {
    state: VideoActiveState;
    userId: number;
  }) => {
    console.log("EVENT: onVideoActiveChange", payload);
    // new active speaker, for example, use for video rendering changes, size changes, depending on your use case.
  };

  private onHostAskUnmuteAudio = (payload: { reason: "Unmute" }) => {
    console.log("EVENT: onHostAskUnmuteAudio", payload);

    this.dispatch({
      type: "SET_NOTIFICATION",
      payload: {
        message: "The host has asked you to unmute your audio.",
        type: "info",
      },
    });
  };

  private activeSpeakerResetTimeout: ReturnType<typeof setTimeout> | null =
    null;
  private onActiveSpeaker = (payload: Array<ActiveSpeaker>) => {
    console.log("EVENT: active-speaker", payload);

    this.dispatch({
      type: "SET_ACTIVE_SPEAKERS",
      payload,
    });

    if (this.activeSpeakerResetTimeout) {
      clearTimeout(this.activeSpeakerResetTimeout);
    }

    this.activeSpeakerResetTimeout = setTimeout(() => {
      this.dispatch({ type: "SET_ACTIVE_SPEAKERS", payload: [] });
    }, 1500);
  };

  private onCurrentAudioLevelChange = (_payload: { level: number }) => {
    // console.log("EVENT: onCurrentAudioLevelChange", payload);
  };

  private onPassivelyStopShare = (payload: PassiveStopShareReason) => {
    console.log("EVENT: onPassivelyStopShare", payload);
    this.dispatch({
      type: "SET_VIEW_MODE",
      payload: { mode: "grid", activeSpeaker: undefined },
    });

    if (payload === PassiveStopShareReason.StopScreenCapture) {
      const { viewMode } = this.getState();
      if (viewMode.mode === "share-screen") {
        this.dispatch({
          type: "SET_VIEW_MODE",
          payload: { mode: "grid", activeSpeaker: undefined },
        });
      }
    }
  };

  private onActiveShareChange = (payload: {
    state: "Active" | "Inactive";
    userId: number;
  }) => {
    console.log("EVENT: onActiveShareChange ", payload);
  };

  private onPeerShareStateChange = (payload: {
    userId: number;
    action: "Start" | "Stop";
  }) => {
    console.log("EVENT: onPeerShareStateChange", payload);
    const { userId, action } = payload;
    /**
     * Use this event to update the UI when a peer starts or stops sharing their screen.
     * For example, you can show/hide a screen share indicator for the user.
     */

    const { viewMode, participants } = this.getState();
    if (action === "Stop") {
      if (
        viewMode.mode === "share-screen" &&
        viewMode.activeSpeaker === userId
      ) {
        this.dispatch({
          type: "SET_VIEW_MODE",
          payload: { mode: "grid", activeSpeaker: undefined },
        });
      }
    }

    if (action === "Start") {
      const sharerUser = participants.find((p) => p.userId === userId);

      if (sharerUser) {
        this.dispatch({
          type: "SET_NOTIFICATION",
          payload: {
            message: `User ${sharerUser?.displayName} has started screen sharing.`,
            type: "info",
          },
        });
      }
    }
  };

  private onCommandChannelStatus = (payload: ConnectionState) => {
    console.log("EVENT: onCommandChannelStatus", payload);

    if (payload === ConnectionState.Connected) {
      const commandClient = this.client.getCommandClient();

      this.dispatch({
        type: "SET_COMMAND_CHANNEL",
        payload: {
          client: commandClient,
          status: ConnectionState.Connected,
          messages: [],
        },
      });
    } else {
      this.dispatch({
        type: "SET_COMMAND_CHANNEL",
        payload: {
          client: null,
          status: payload,
          messages: [],
        },
      });
    }
  };

  private onCommandChannelMessage = (payload: CommandChannelMsg) => {
    const { commandChannel } = this.getState();
    if (!commandChannel || !commandChannel.client) {
      console.warn(
        "Command channel is not initialized or client is not available."
      );
      return;
    }
    this.dispatch({
      type: "ADD_COMMAND_CHANNEL_MESSAGE",
      payload,
    });
  };

  private onChatPrivilegeChange = (payload: {
    chatPrivilege: ChatPrivilege;
  }) => {
    console.log("EVENT: onChatPrivilegeChange", payload);

    const chatClient = this.client.getChatClient();
    this.dispatch({
      type: "SET_CHAT_CHANNEL",
      payload: {
        client: chatClient,
        privilege: payload.chatPrivilege,
      },
    });
  };
}

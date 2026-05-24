import { State, Action } from "./types";

export function videoCallReducer(state: State, action: Action): State {
  switch (action.type) {
    case "SET_CONNECTION": {
      return {
        ...state,
        connection: action.payload,
      };
    }
    case "SET_PARTICIPANTS": {
      return {
        ...state,
        participants: action.payload,
      };
    }
    case "SET_CURRENT_PARTICIPANT": {
      return {
        ...state,
        currentParticipant: action.payload,
      };
    }
    case "SET_ACTIVE_SPEAKERS": {
      return {
        ...state,
        activeSpeakers: action.payload,
      };
    }
    case "SET_DEVICE": {
      return {
        ...state,
        device: action.payload,
      };
    }
    case "SET_DEVICE_PERMISSION": {
      return {
        ...state,
        devicePermission: action.payload,
      };
    }
    case "SET_VIEW_MODE": {
      return {
        ...state,
        viewMode: action.payload,
      };
    }
    case "SET_WIDGET_VIEW": {
      return {
        ...state,
        widgetView: action.payload,
      };
    }
    case "SET_COMMAND_CHANNEL": {
      if (!action.payload) {
        return state;
      }

      return {
        ...state,
        commandChannel: {
          ...state.commandChannel, // ⬅️ keep old messages if any
          ...action.payload, // overwrite client / status
          messages:
            action.payload.messages ?? state.commandChannel?.messages ?? [],
        },
      };
    }
    case "ADD_COMMAND_CHANNEL_MESSAGE": {
      if (!state.commandChannel) return state;

      return {
        ...state,
        commandChannel: {
          ...state.commandChannel,
          messages: [...state.commandChannel.messages, action.payload],
        },
      };
    }
    case "SET_CHAT_CHANNEL": {
      if (!action.payload) {
        return state;
      }

      return {
        ...state,
        chatChannel: action.payload,
      };
    }

    case "SET_ALERT": {
      return {
        ...state,
        alert: action.payload,
      };
    }
    case "CLEAR_ALERT": {
      return {
        ...state,
        alert: undefined,
      };
    }
    case "SET_NOTIFICATION": {
      return {
        ...state,
        notification: action.payload,
      };
    }
    case "CLEAR_NOTIFICATION": {
      return {
        ...state,
        notification: undefined,
      };
    }
    case "SET_CONTACT": {
      return {
        ...state,
        contact: action.payload,
      };
    }
    case "SET_SESSION": {
      return {
        ...state,
        session: action.payload,
      };
    }
    case "SET_EVENTS": {
      return {
        ...state,
        events: action.payload,
      };
    }

    default: {
      throw Error("Unknown action type: " + action.type);
    }
  }
}

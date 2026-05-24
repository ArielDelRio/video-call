import { MenuOption } from "@/package/types/MenuOption";
import { ParticipantPropertiesPayload } from "@zoom/videosdk";

export type Handlers = {
  onRenderMenuOptions?: ({
    participant,
    defaultOptions,
  }: {
    participant: ParticipantPropertiesPayload;
    defaultOptions: MenuOption[];
  }) => MenuOption[];
};

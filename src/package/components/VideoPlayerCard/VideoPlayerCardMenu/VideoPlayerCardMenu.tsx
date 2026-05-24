import { alpha, IconButton, Menu, MenuItem, useTheme } from "@mui/material";
import MoreHorizIcon from "@mui/icons-material/MoreHoriz";
import React, { useState } from "react";
import { ParticipantPropertiesPayload } from "@zoom/videosdk";
import { useVideoCall } from "@/package/context/VideoCall/context";
import { MenuOption } from "@/package/types/MenuOption";
import { useVideoCallHandlers } from "@/package/context/VideoCallHandlers/context";
import { SendFilesMenuOption } from "./MenuOptions/SendFilesMenuOption/SendFilesMenuOption";

interface VideoPlayerCardMenuProps {
  participant: ParticipantPropertiesPayload;
}

export const VideoPlayerCardMenu = ({
  participant,
}: VideoPlayerCardMenuProps) => {
  const { currentParticipant, device, client } = useVideoCall();
  const { onRenderMenuOptions } = useVideoCallHandlers();

  const theme = useTheme();

  const isCurrentParticipant =
    currentParticipant?.userId === participant.userId;

  const [anchorEl, setAnchorEl] = useState<null | HTMLElement>(null);
  const open = Boolean(anchorEl);

  const handleClick = (event: React.MouseEvent<HTMLButtonElement>) => {
    event.stopPropagation();
    setAnchorEl(event.currentTarget);
  };

  const onCloseMenu = () => {
    setAnchorEl(null);
  };

  const handleClose = (
    e:
      | React.MouseEvent<HTMLLIElement | HTMLButtonElement, MouseEvent>
      | React.KeyboardEvent<HTMLInputElement>
  ) => {
    e.stopPropagation();
    onCloseMenu();
  };

  const defaultOptions: MenuOption[] = [
    {
      key: "remove",
      type: "default",
      label: "Remove from the session",
      action: () => {
        client.removeUser(participant.userId);
      },
      color: theme.palette.error.main,
      hide:
        isCurrentParticipant ||
        (currentParticipant && !currentParticipant.isHost),
    },
    {
      key: "mute",
      type: "default",
      label: "Ask to unmute",
      action: () => {
        device.stream?.unmuteAudio(participant.userId);
      },
      hide:
        isCurrentParticipant ||
        (currentParticipant && !currentParticipant.isHost) ||
        participant.muted === undefined ||
        !participant.muted,
    },
    {
      key: "send_file",
      type: "custom",
      element: (
        <SendFilesMenuOption participant={participant} onClose={onCloseMenu} />
      ),
      // Disable "Send file(using zoom send file feature)" option for now
      hide: true, // isCurrentParticipant
    },
  ];

  const options =
    onRenderMenuOptions?.({
      participant,
      defaultOptions,
    }) || defaultOptions;

  const optionsToShow = options.filter((option) => !option.hide);

  if (!optionsToShow.length) {
    return null;
  }

  return (
    <>
      <IconButton
        aria-controls={open ? "basic-menu" : undefined}
        aria-haspopup="true"
        aria-expanded={open ? "true" : undefined}
        onClick={handleClick}
        sx={{
          backgroundColor: alpha(theme.palette.grey[800], 0.5),
          backdropFilter: "blur(6px)",
          color: theme.palette.common.white,
          p: 0.5,
          borderRadius: 2,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          boxShadow: theme.shadows[2],
          transition: "all 0.3s ease",
          [theme.breakpoints.down("sm")]: {
            p: 0.25,
            "& svg": {
              fontSize: "1.5rem",
            },
          },
          "&:hover": {
            backgroundColor: theme.palette.grey[900],
            backdropFilter: "none",
            opacity: 1,
          },
        }}
      >
        <MoreHorizIcon />
      </IconButton>
      <Menu
        anchorEl={anchorEl}
        open={open}
        onClose={handleClose}
        slotProps={{
          list: {
            "aria-labelledby": "basic-button",
          },
        }}
        sx={{
          "& .MuiPaper-root": {
            backgroundColor: alpha(theme.palette.grey[900], 0.9),
            backdropFilter: "blur(8px)",
            color: theme.palette.common.white,
            borderRadius: 2,
            boxShadow: theme.shadows[4],
          },
          "& .MuiMenuItem-root": {
            fontSize: "0.9rem",
            transition: "background-color 0.2s",
            "&:hover": {
              backgroundColor: alpha(theme.palette.grey[700], 0.5),
            },
          },
        }}
      >
        {optionsToShow.map((option) => {
          return option.type === "custom" ? (
            <React.Fragment key={option.key}>{option.element}</React.Fragment>
          ) : (
            <MenuItem
              key={option.key}
              onClick={(e) => {
                e.stopPropagation();
                option.action();
                handleClose(e);
              }}
              sx={{
                color: option.color || theme.palette.text.primary,
              }}
            >
              {option.label}
            </MenuItem>
          );
        })}
      </Menu>
    </>
  );
};

import { useVideoCall } from "@/package";
import { ContactInput } from "@/package/types/Contact";
import {
  Avatar,
  Box,
  Button,
  FormControl,
  InputLabel,
  MenuItem,
  Paper,
  Select,
  SelectChangeEvent,
  Typography,
} from "@mui/material";

interface Props {
  contactList: ContactInput[];
  contact?: ContactInput;
  handleSetContact: (contact: ContactInput | undefined) => void;
}

const ControlPanel = ({ contact, handleSetContact, contactList }: Props) => {
  const { prepareSession } = useVideoCall();
  const handleSelectContact = (event: SelectChangeEvent<string | "">) => {
    event.preventDefault();
    const selectedContact = contactList.find(
      (contact) => contact.identity === event.target.value
    );
    if (selectedContact) {
      handleSetContact(selectedContact);
    }
  };

  const handleStartVideoCallAuto = async () => {
    prepareSession({
      sessionName: `session-${Math.random().toString(36).substring(2, 15)}`,
      sessionPasscode: Math.random().toString(36).substring(2, 8),
    });
  };

  const handleStartVideoCallTest = async () => {
    prepareSession({
      sessionName: `test-session`,
      sessionPasscode: `test123`,
    });
  }

  return (
    <Paper
      elevation={3}
      sx={{
        width: "300px",
        minHeight: "300px",
        bgcolor: "white",
        m: 10,
        py: 2,
        px: 5,
      }}
    >
      <Box display={"flex"} flexDirection={"column"} gap={2}>
        <Box display={"flex"} justifyContent={"space-between"}>
          <Typography variant="h4">Control Panel</Typography>
        </Box>

        <Box>
          {/* Contact Select Dropdown */}
          <FormControl fullWidth>
            <InputLabel id="contact-select-label">
              Select your contact
            </InputLabel>
            <Select
              labelId="contact-select-label"
              id="contact-select"
              value={contact?.identity || ""}
              onChange={handleSelectContact}
              renderValue={(value) => {
                const selectedContact = contactList.find(
                  (contact) => contact.identity === value
                );
                return (
                  <Box display={"flex"}>
                    <Avatar
                      alt={selectedContact?.label}
                      sx={{ width: 24, height: 24, mr: 1 }}
                      src={selectedContact?.avatar || "/"}
                    />
                    <Typography variant={"subtitle1"}>
                      {selectedContact?.label}
                    </Typography>
                  </Box>
                );
              }}
            >
              {contactList.map((contact) => (
                <MenuItem key={contact.identity} value={contact.identity}>
                  <Avatar
                    alt={contact.label}
                    sx={{ width: 24, height: 24, mr: 1 }}
                    src={contact.avatar || "/"}
                  />
                  <Typography variant={"subtitle1"}>{contact.label}</Typography>
                </MenuItem>
              ))}
            </Select>
          </FormControl>

          {/* Remove Identity Button */}
          <Button
            fullWidth
            variant="contained"
            color={"error"}
            disabled={!contact}
            onClick={() => handleSetContact(undefined)}
          >
            Remove Identity
          </Button>
        </Box>
      </Box>

      <Box>
        <Button
          variant="contained"
          color="primary"
          onClick={handleStartVideoCallAuto}
        >
          Start Video Call automatically
        </Button>
      </Box>
      <Box mt={2}>
        <Button
          variant="contained"
          color="secondary"
          onClick={handleStartVideoCallTest}
        >
          Start Video Call to Test Session
        </Button>
      </Box>
    </Paper>
  );
};

export default ControlPanel;

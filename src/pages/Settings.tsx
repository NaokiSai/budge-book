import Box from '@mui/material/Box';
import List from '@mui/material/List';
import ListItem from '@mui/material/ListItem';
import ListItemText from '@mui/material/ListItemText';
import Switch from '@mui/material/Switch';
import Typography from '@mui/material/Typography';
import { BASE_COLOR } from '@src/constants/color';

export default function Settings() {
  return (
    <Box sx={{ p: 2 }}>
      <Typography variant="h6" component="h6" gutterBottom>
        Settings Comming Sonn
      </Typography>
      <Typography variant="body2" color="textSecondary" sx={{ mb: 3 }}>
        Manage your application preferences
      </Typography>

      <List>
        <ListItem>
          <ListItemText primary="Notifications" secondary="Enable push notifications" />
          <Switch defaultChecked />
        </ListItem>
        <ListItem>
          <ListItemText primary="Dark Mode" secondary="Use dark theme" />
          <Switch />
        </ListItem>
        <ListItem>
          <ListItemText primary="Auto-save" secondary="Automatically save changes" />
          <Switch defaultChecked />
        </ListItem>
      </List>

      <Box sx={{ mt: 3, pt: 2, borderTop: `1px solid ${BASE_COLOR.BORDER_GRAY}` }}>
        <Typography variant="subtitle2" color="textSecondary">
          Version 1.0.0
        </Typography>
      </Box>
    </Box>
  );
}

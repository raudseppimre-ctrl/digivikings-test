import CreateSectorForm from 'components/CreateSectorForm';
import EditSectorForm from 'components/EditSectorForm';
import Box from '@mui/material/Box';
import Tab from '@mui/material/Tab';
import Tabs from '@mui/material/Tabs';
import { Link, Navigate, Route, Routes, useMatch } from 'react-router-dom';
import Users from 'routes/Users';
import UserEditPage from 'routes/Users/EditPage';
import Sectors from 'routes/Sectors';

export default function App() {
  const currentRoute = useMatch('/:path/*')?.pathnameBase;

  return (
    <>
      <Tabs value={currentRoute} centered>
        <Tab component={Link} label="Sectors" to="/sectors" value="/sectors" />
        <Tab component={Link} label="Users" to="/users" value="/users" />
      </Tabs>
      <Box p={2}>
        <Routes>
          <Route path="/users" element={<Users />} />
          <Route path="/users/new" element={<UserEditPage />} />
          <Route path="/users/:id/edit" element={<UserEditPage />} />
          <Route path="/sectors" element={<Sectors />} />
          <Route path="/sectors/new" element={<CreateSectorForm />} />{' '}
          <Route path="/sectors/:id/edit" element={<EditSectorForm />} />{' '}
          <Route path="*" element={<Navigate to="/users" replace />} />
        </Routes>
      </Box>
    </>
  );
}

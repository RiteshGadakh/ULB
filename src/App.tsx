import { Route, BrowserRouter as Router, Routes } from 'react-router-dom';
import AppRoute from '@routes/AppRoute';
import SnackbarMessage from '@components/common/SnackbarMessage';
import CommonDrawerComponent from '@components/drawer';
import CommonDialogComponent from '@components/dialog';
import { LocalizationProvider } from '@mui/x-date-pickers';
import { AdapterDayjs } from '@mui/x-date-pickers/AdapterDayjs';

const App = () => {
    return (
        <LocalizationProvider dateAdapter={AdapterDayjs}>
            <Router>
                <Routes>
                    <Route path="*" element={<AppRoute />} />
                </Routes>
                <CommonDrawerComponent />
                <CommonDialogComponent />
                <SnackbarMessage />
            </Router>
        </LocalizationProvider>
    );
};

export default App;

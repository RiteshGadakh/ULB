import { Box, Paper, Tab, Tabs } from "@mui/material";
import { useEffect, useState } from "react";
import { People, Collections } from "@mui/icons-material";
import GlobalDrawerContent from "../GlobalDrawerContent";
import { useSelector } from "react-redux";
import { RootState } from "../../../redux/store";
import { EventData } from "@utils/dto/module/event.type";
import { GetEventDetailSerivce } from "@utils/services/events.service";
import BasicDetails from "./components/BasicDetails";
import TabPanel from "@components/common/TabPanel";
import LoaderText from "@components/common/loader/LoaderText";
import GuestListCard from "./components/GuestListCard";
import EventGallery from "./components/EventGallery";

const tabs = [
    { label: "Event Guests", icon: <People fontSize="small" />, slug: "EventGuests" },
    { label: "Event Gallery", icon: <Collections fontSize="small" />, slug: "EventGallery" },
];


const FarmerProfilePage: React.FC = () => {
    const [selectedTabIndex, setSelectedTabIndex] = useState(0);
    const { drawerData } = useSelector((state: RootState) => state.drawer);
    const [isLoading, setIsLoading] = useState<boolean>(false)
    const [eventDetails, setEventDetails] = useState<EventData | null>(null)
    const handleChange = (event: React.SyntheticEvent, newValue: number) => {
        setSelectedTabIndex(newValue);
    };

    useEffect(() => {
        const fetchOpdNumbers = async () => {
            if (!drawerData) return
            setIsLoading(true)
            const { code, data } = await GetEventDetailSerivce({
                "uuid": drawerData,
            });
            if (data && code === 200) {
                setEventDetails(data.event);
            } else {
                setEventDetails(null)
            }
            setIsLoading(false)
        };
        fetchOpdNumbers();
    }, []);

    const renderTabContent = (slug: string) => {
        switch (slug) {
            case "EventGuests":
                return <GuestListCard guests={eventDetails?.guests || []} eventDetails={eventDetails?.event || null} />;
            case "EventGallery":
                return <EventGallery event_id={eventDetails?.event.id || []} />;
            default:
                return null;
        }
    };
    if (isLoading) {
        return <LoaderText />
    }
    return (
        <GlobalDrawerContent drawerBody={
            <>
                <BasicDetails eventDetails={eventDetails || null} />
                <Paper >
                    <Box sx={{ borderTop: 1, borderColor: 'grey.400' }}>
                        <Tabs value={selectedTabIndex} onChange={handleChange} variant="scrollable" scrollButtons="auto">
                            {tabs.map((tabItem, index) => (
                                <Tab
                                    key={index + 'map'}
                                    sx={{ py: 0, px: 1, fontSize: '0.825em', fontWeight: 600, minHeight: 48 }}
                                    label={tabItem.label}
                                    icon={tabItem.icon}
                                    disabled={tabItem.slug === 'MOUlistPage' && eventDetails?.event.status !== 'approved'}
                                    iconPosition="start"
                                />
                            ))}
                        </Tabs>
                    </Box>
                    <Box p={0} sx={{ maxHeight: 'calc(90vh - 150px)', minHeight: 'calc(90vh - 150px)', overflowY: 'auto', scrollBehavior: 'smooth', }} >
                        {tabs.map((tab, index) => (
                            <TabPanel key={tab.slug} value={selectedTabIndex} index={index}>
                                {renderTabContent(tab.slug)}
                            </TabPanel>
                        ))}
                    </Box>
                </Paper>
            </>}
            isShowDrawerFooter={false}
        />
    );
};

export default FarmerProfilePage;
import React from "react";
import GlobalDrawerContent from "@components/drawer/GlobalDrawerContent";
import MultiStepTandaDetailsForm from "@pages/admin/appilcation/create-application";

const TandaDetailsUpdateDrawer: React.FC = () => {
    return (
        <GlobalDrawerContent
            drawerBody={
                <MultiStepTandaDetailsForm />
            }
            isShowDrawerFooter={false}
        />
    );
};

export default TandaDetailsUpdateDrawer;
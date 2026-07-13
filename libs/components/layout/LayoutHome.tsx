import React, { useEffect } from "react";
import Head from "next/head";
import { Stack } from "@mui/material";
import Footer from "../Footer";
import Chat from "../Chat";
import ChatbotWidget from "../chatbot/ChatbotWidget";
import useDeviceDetect from "../../hooks/useDeviceDetect";
import { useReactiveVar } from "@apollo/client";
import { userVar } from "../../../apollo/store";
import { getJwtToken, updateUserInfo } from "../../auth";


const withLayoutMain = (Component: any) => {
  return (props: any) => {
    const device = useDeviceDetect();
    const user = useReactiveVar(userVar);

    useEffect(() => {
      const jwt = getJwtToken();
      if (jwt) updateUserInfo(jwt);
    }, []);

    if (device === "mobile") {
      return (
        <>
          <Head>
            <title>Ventura</title>
            <meta name={"title"} content={"Ventura"} />
          </Head>
          <Stack id="mobile-wrap">
            <Stack id={"main"}><Component {...props} /></Stack>
            <Stack id={"footer"}><Footer /></Stack>
          </Stack>
        </>
      );
    } else {
      return (
        <>
          <Head>
            <title>Ventura</title>
            <meta name={"title"} content={"Ventura"} />
          </Head>
          <Stack id="pc-wrap">
            <Stack id={"main"}><Component {...props} /></Stack>
            <Chat />
            <ChatbotWidget />
            <Stack id={"footer"}><Footer /></Stack>
          </Stack>
        </>
      );
    }
  };
};


export default withLayoutMain;

import React from "react";
import ReactDOM from "react-dom";
import { BrowserRouter } from "react-router-dom";
// Context
import { PostsContextProvider } from "./context/PostsContext";
import { AuthContextProvider } from "./context/AuthContext";
// Utilities
import { MantineProvider } from "@mantine/core";
import App from "./App";
import "./index.css";

ReactDOM.render(
   <MantineProvider theme={{ colorScheme: "dark" }} withGlobalStyles>
      <AuthContextProvider>
         <PostsContextProvider>
            <BrowserRouter>
               <App />
            </BrowserRouter>
         </PostsContextProvider>
      </AuthContextProvider>
   </MantineProvider>,
   document.getElementById("root")
);

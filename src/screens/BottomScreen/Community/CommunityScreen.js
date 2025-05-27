import React from "react";
import {
  View,
  Text,
  StyleSheet,
  Pressable,
  Modal,
  Linking,
} from "react-native";
import CommunityModal from "../../../components/Home/CommunityModal";
import { communitiesData } from "../../../components/Home/CommunityModal";
import { FontAwesome } from "@expo/vector-icons";
import CommunityHeader from "./CommunityHeader";
import CommunityBottom from "./CommunityBottom";
export function CommunityScreen({}) {
  return (
    <>
      <View style={styles.container}>
         
          <CommunityHeader />
          
        
          
      </View>
    </>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
   // gap:20,
   // backgroundColor: "transprent",
   // padding:10
    // padding: 20,
    // padding:10
    // paddingTop: 60
  },
  container2: {
    flex: 0.8,
    borderRadius: 10,
    flexDirection:'column',
   // gap:20,
   // backgroundColor: 'transparent'
  },
  communityTitle: {
    fontFamily: "PoppinsHeader",
    fontSize: 12,
  },
  communtiesInfo: {
    marginTop: 20,
    gap: 10,
    flexWrap: "wrap",
    flexDirection: "row",
    justifyContent: "space-between",
  },
  communityBox: {
    width: "48%",
    borderRadius: 10,
    padding: 10,
    flexDirection: "row",
    justifyContent: "center",
    gap: 2,
    borderWidth: 1,
    borderColor: "#ddd",
    fontSize: 10,
  },
  ripple: {
    color: "white",
  },
  JoinButton: {
    marginTop: 24,
    backgroundColor: "black",
    paddingVertical: 12,
    borderRadius: 10,
    alignItems: "center",
    shadowColor: "#000",
    shadowOpacity: 0.2,
    shadowOffset: { width: 0, height: 2 },
    shadowRadius: 3,
  },
  JoinButtonText: {
    color: "#fff",
    fontWeight: "600",
    fontSize: 12,
  },
  Boxicon: {
    margin: 20,
    borderRadius: 50,
    backgroundColor: "#eee",
    alignItems: "center",
    height: 35,
    width: 35,
    justifyContent: "center",
  },
  SocialMediaIcons: {
    marginTop: 20,
    flexDirection: "row",
    justifyContent: "center",
    gap: 20,
  },
});

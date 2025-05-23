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

export function CommunityScreen({}) {
  return (
    <>
      <View style={styles.container}>
        <Pressable></Pressable>
        <View>
          <Text style={[styles.communityTitle]}>
            {" "}
            communinties and CHallenges{" "}
          </Text>
        </View>
        <View style={styles.communtiesInfo}>
          {communitiesData.map((community, index) => (
            <Pressable
              key={index}
              style={[
                styles.communityBox,
                { backgroundColor: community.color },
              ]}
              android_ripple={styles.ripple}
            >
              <Text style={styles.communityTitle}> {community.title} </Text>
            </Pressable>
          ))}
        </View>
        <Pressable
          onPress={() =>
            Linking.openURL("https://chat.whatsapp.com/CjGIIXmod6C3jHm2Ru1Znn")
          }
          android_ripple={styles.ripple}
          style={[styles.JoinButton]}
        >
          <Text style={styles.JoinButtonText}>
            {" "}
            Join our communtity main here{" "}
          </Text>
        </Pressable>
      </View>
    </>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    background: "white",
    padding: 20,
  },
  communityTitle: {
    fontFamily: "PoppinsHeader",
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
    gap: 8,
    borderWidth: 1,
    borderColor: "#ddd",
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
    flexDirection: "row",
    margin: 20,
    borderRadius: 50,
    backgroundColor: "#eee",
    alignItems: "center",
  },
  SocialMediaIcons: {
    marginTop: 20,
    flexDirection: "row",
    justifyContent: "center",
    gap: 20,
  },
});

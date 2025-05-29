import React from "react";
import { View, Pressable, StyleSheet, StatusBar  , Text} from "react-native";
import { FontAwesome } from "@expo/vector-icons";
import { communitiesData } from "../../../components/Home/CommunityModal";

function CommunityBottom() {
  return (
    <>
    <View style={styles.container}>
      <View style={styles.container2}>
        <Text style={{ fontWeight: "bold", fontFamily: "Poppins" , fontSize:20 }}>
          Our Communities
        </Text>
        <Pressable></Pressable>

        <View>
          <Text style={{}}> Communities and Challenges </Text>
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
            Join our main communtity here {" "}
          </Text>
        </Pressable>
        <View style={styles.SocialMediaIcons}>
          <View style={styles.Boxicon}>
            <FontAwesome name="facebook" color={"black"} size={16} />
          </View>
          <View style={styles.Boxicon}>
            <FontAwesome name="linkedin" color={"black"} size={16} />
          </View>
          <View style={styles.Boxicon}>
            <FontAwesome name="instagram" color={"black"} size={16} />
          </View>
        </View>
      </View>
      </View>
    </>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 0.9,
    padding:20,
    borderTopLeftRadius:20,
    borderTopEndRadius:30,
    //marginBottom:30,
    backgroundColor: 'white'
  },
  container2:{
   // flex:0.9,
   // padding:10,
   // margin:10
   marginBottom:60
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
    borderStyle: 'dashed'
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
   // marginTop: 2,
    flexDirection: "row",
    justifyContent: "center",
   // gap: 20,
   
  },
});

export default CommunityBottom;

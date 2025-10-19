import {
  Linking,
  Modal,
  Pressable,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import React from 'react';
import FontAwesome from '@expo/vector-icons/FontAwesome';
// import communityImg from '../../../../assets/images/communityImage.png';
import { Image } from 'expo-image';
import AntDesign from '@expo/vector-icons/AntDesign';

const CLOUDINARY_BASE_COMMUNITY =
  'https://res.cloudinary.com/duuzix1zh/image/upload/v1755009960/communityImage_ahxr45.png';

const communitiesData = [
  {
    title: 'No Soda Gang',
    color: '#c4fddc',
    link: 'https://chat.whatsapp.com/G2U8PJWi7pM9F7cHvgDVeH',
  },
  {
    title: '10K Daily Steps gang',
    color: '#e8a8fa',
    link: 'https://chat.whatsapp.com/HWOSJLYywTXII7OlwIPhYu',
  },
  {
    title: 'No Fried Foods Trybe',
    color: '#fdd384',
    link: 'https://chat.whatsapp.com/K17vzHATcaH18jPEfMAqlW',
  },
  {
    title: 'Nutrients Fasting Group',
    color: '#c4fddc',
    link: 'https://chat.whatsapp.com/L1tWIsHPAw95SKXSmiXT2Q',
  },
];

const CommunityModal = ({
  isCommunityModalVisible,
  setIsCommunityModalVisible,
  innerTextColor,
  innerBackgroundColoring,
  textColor,
  backgroundColoring,
  isLight,
}) => {
  return (
    <>
      <Modal
        animationType='slide'
        onRequestClose={() => {
          console.log('Modal has been closed from navigation.');
          setIsCommunityModalVisible(!isCommunityModalVisible);
        }}
        transparent={true}
        visible={isCommunityModalVisible}
      >
        <Pressable
          onPress={() => {
            console.log('Modal has been closed from tap.');
            setIsCommunityModalVisible(!isCommunityModalVisible);
          }}
          style={[
            styles.modalContainerBackground,
            {
              backgroundColor: isLight
                ? 'rgba(0, 0, 0, 0.58)'
                : 'rgba(0, 0, 0, 0.78)',
            },
          ]}
        ></Pressable>
        <View
          style={[
            styles.modalContainer,
            {
              backgroundColor: innerBackgroundColoring,
            },
          ]}
        >
          <View style={styles.imageContainer}>
            <Image
              source={{ uri: CLOUDINARY_BASE_COMMUNITY }}
              style={styles.image}
              transition={200}
              cachePolicy='immutable'
            />
          </View>
          <Pressable
            onPress={() => setIsCommunityModalVisible(false)}
            style={styles.closeBtn}
            android_ripple={{ color: '#ddd', borderless: true }}
            hitSlop={10}
          >
            <AntDesign name='closecircle' size={26} color='white' />
          </Pressable>

          <View style={{ marginHorizontal: 25 }}>
            <View>
              <Text
                style={[styles.communitiesTitle, { color: innerTextColor }]}
              >
                Our Communities
              </Text>
              <Text style={[styles.communitiesSub, { color: innerTextColor }]}>
                Communities and Challenges
              </Text>
            </View>
            <View
              style={{
                marginTop: 20,
                gap: 10,
                flexWrap: 'wrap',
                flexDirection: 'row',
                justifyContent: 'space-between',
              }}
            >
              {communitiesData.map((community, index) => (
                <Pressable
                  key={index}
                  style={[
                    styles.communityBox,
                    { backgroundColor: community.color },
                  ]}
                  android_ripple={styles.ripple}
                  onPress={() => Linking.openURL(community.link)}
                >
                  {/* <Image source={community.image} style={styles.image} /> */}
                  <Text style={styles.communityTitle}>{community.title}</Text>
                </Pressable>
              ))}
            </View>
            <Pressable
              onPress={() =>
                Linking.openURL(
                  'https://chat.whatsapp.com/KMpdXSiVDnq4AJ4FGXwUoV'
                )
              }
              android_ripple={styles.ripple}
              style={[styles.joinButton]}
            >
              <Text style={styles.joinButtonText}>
                Join our Main Community here
              </Text>
            </Pressable>
            <View style={styles.socialIcons}>
              <View style={styles.iconBox}>
                <FontAwesome name='facebook' size={16} color='black' />
              </View>
              <View style={styles.iconBox}>
                <FontAwesome name='linkedin' size={16} color='black' />
              </View>
              <View style={styles.iconBox}>
                <FontAwesome name='instagram' size={16} color='black' />
              </View>
            </View>
          </View>
        </View>
      </Modal>
    </>
  );
};

export default CommunityModal;

const styles = StyleSheet.create({
  modalContainer: {
    width: '100%',
    height: '70%',
    borderTopRightRadius: 20,
    borderTopLeftRadius: 20,
    position: 'absolute',
    overflow: 'hidden',
    // bottom: '-25%',
    bottom: 0,
    zIndex: 2,
    paddingBottom: 20,
    // paddingHorizontal: 25,
  },
  modalContainerBackground: {
    position: 'absolute',
    // top: 0,
    bottom: 0,
    left: 0,
    right: 0,
    width: '100%',
    height: '100%',
    zIndex: 1,
  },
  communitiesTitle: {
    fontFamily: 'PoppinsHeader',
    fontSize: 16,
  },
  communitiesSub: {
    fontFamily: 'Poppins',
    fontSize: 12,
    marginTop: 3,
  },
  communityBox: {
    width: '48%',
    borderRadius: 10,
    padding: 10,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    borderWidth: 1,
    borderColor: '#ddd',
  },

  communityTitle: {
    fontSize: 12,
    fontWeight: '600',
    flexShrink: 1,
  },

  joinButton: {
    marginTop: 24,
    backgroundColor: 'black',
    paddingVertical: 12,
    borderRadius: 10,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOpacity: 0.2,
    shadowOffset: { width: 0, height: 2 },
    shadowRadius: 3,
  },

  joinButtonText: {
    color: '#fff',
    fontWeight: '600',
    fontSize: 12,
  },

  socialIcons: {
    marginTop: 20,
    flexDirection: 'row',
    justifyContent: 'center',
    gap: 20,
  },

  iconBox: {
    width: 35,
    height: 35,
    borderRadius: 50,
    backgroundColor: '#eee',
    justifyContent: 'center',
    alignItems: 'center',
  },
  ripple: {
    color: 'white',
    borderless: false,
  },
  image: {
    width: '100%',
    height: '100%',
  },
  imageContainer: {
    width: '100%',
    height: '47%',
  },
  closeBtn: {
    position: 'absolute',
    top: 12,
    right: 12,
    zIndex: 5,

    // optional: pill background to improve contrast on images
    backgroundColor: 'rgba(255,255,255,0.9)',
    borderRadius: 16,
    padding: 2,

    // Android elevation for visibility
    elevation: 3,
    // iOS shadow
    shadowColor: '#000',
    shadowOpacity: 0.15,
    shadowRadius: 4,
    shadowOffset: { width: 0, height: 2 },
  },
});

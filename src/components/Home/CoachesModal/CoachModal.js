import {
  Linking,
  Modal,
  Pressable,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import React from 'react';
import { SafeAreaView } from 'react-native-safe-area-context';
import AntDesign from '@expo/vector-icons/AntDesign';
import FontAwesome from '@expo/vector-icons/FontAwesome';
import { Image } from 'expo-image';

const CoachModal = ({
  coachModalShow,
  setCoachModalShow,
  name,
  role,
  about,
  image,
  whatsapLink,
}) => {
  return (
    <SafeAreaView>
      <Modal
        animationType='fade'
        style={styles.modalContainer}
        transparent
        onRequestClose={() => setCoachModalShow(!coachModalShow)}
        visible={coachModalShow}
      >
        <Pressable
          onPress={() => setCoachModalShow(false)}
          style={styles.inner}
        ></Pressable>
        <View style={styles.outer}>
          <Pressable
            android_ripple={styles.ripple}
            onPress={() => setCoachModalShow(false)}
            style={{ position: 'relative', zIndex: 100 }}
          >
            <AntDesign
              style={{ position: 'absolute', right: 10, top: 8 }}
              name='closecircle'
              size={26}
              color='black'
            />
          </Pressable>
          <View style={styles.details}>
            {/* <Text style={styles.header}>{name} - {role}</Text> */}
            <Image
              source={{ uri: image }}
              style={styles.image}
              transition={200}
              cachePolicy='immutable'
            />
            <Text
              style={{
                fontSize: 22,
                fontWeight: 600,
                marginTop: 10,
                fontFamily: 'PoppinsHeader',
              }}
            >
              {name}
            </Text>
            <Text style={{ fontSize: 16 }}>{role}</Text>
            <Text style={styles.about}>{about}</Text>
            <View style={{ width: '100%', paddingHorizontal: 15 }}>
              <Pressable
                onPress={() => Linking.openURL(whatsapLink)}
                style={styles.whatsapButton}
              >
                <FontAwesome name='whatsapp' size={20} color='white' />
                <Text style={styles.contactButton}>Message On WhatsApp</Text>
              </Pressable>
            </View>
          </View>
        </View>
      </Modal>
    </SafeAreaView>
  );
};

export default CoachModal;

const styles = StyleSheet.create({
  modalContainer: {
    position: 'relative',
  },
  inner: {
    height: '100%',
    backgroundColor: 'black',
    opacity: 0.8,
  },
  outer: {
    backgroundColor: 'white',
    borderRadius: 10,
    width: '90%',
    height: '80%',
    top: '10%',
    left: '5%',
    position: 'absolute',
  },
  ripple: {
    color: 'white',
    borderless: false,
  },
  details: {
    // justifyContent: 'center',
    alignItems: 'center',
    height: '100%',
  },
  header: {
    fontFamily: 'PoppinsHeader',
    fontWeight: '700',
    fontSize: 16,
  },
  image: {
    width: '100%',
    height: '50%',
  },
  about: {
    paddingHorizontal: 15,
    fontSize: 14,
    fontWeight: '400',
    marginTop: 10,
    color: 'gray',
    textAlign: 'center',
  },
  whatsapButton: {
    backgroundColor: '#1C3932',
    marginTop: 15,
    borderRadius: 10,
    width: '100%',
    paddingVertical: 12,
    display: 'flex',
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    gap: 8,
  },
  contactButton: {
    fontSize: 14,
    fontWeight: '700',
    color: 'white',
  },
});

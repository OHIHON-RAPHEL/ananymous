import React, { useContext, useEffect, useRef, useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Alert } from 'react-native';
import GradeTabs from './GradeTabs';
import { AuthContext } from '../../../../utils/AuthContext';
import { FontAwesome } from '@expo/vector-icons';
import { Image } from 'expo-image';
import ViewShot, { captureRef } from 'react-native-view-shot';
import * as Sharing from 'expo-sharing';

const CLOUDINARY_BASE_HEALTH =
  'https://res.cloudinary.com/duuzix1zh/image/upload/v1726515710/healthScore_jpnrgg.png';

const Content = ({
  innerTextColor,
  textColor,
  backgroundColoring,
  innerBackgroundColoring,
}) => {
  const { steps, getHealthScore, user } = useContext(AuthContext);

  const [grades, setGrades] = useState({ A:false, B:false, C:false, D:false, E:false });
  const [grade, setGrade] = useState('');
  const cardRef = useRef(null);

  useEffect(() => {
    const init = async () => {
      try {
        const healthScoreData = await getHealthScore(user._id);
        if (!healthScoreData) return;
        console.log(healthScoreData.grade);
        setGrade(healthScoreData.grade);
        setGrades(prev => ({ ...prev, [healthScoreData.grade]: true }));
      } catch (e) {
        console.log(e);
      }
    };
    init();
  }, []);

  const shareComponentAsImage = async () => {
    try {
      // capture to a temp PNG file (works in Expo Managed)
      const uri = await captureRef(cardRef, {
        format: 'png',
        quality: 1,
        result: 'tmpfile',
      });

      const available = await Sharing.isAvailableAsync();
      if (!available) {
        Alert.alert('Sharing not available', 'Native sharing is not available on this device.');
        return;
      }
      await Sharing.shareAsync(uri, {
        dialogTitle: 'Share your health snapshot',
        mimeType: 'image/png',
      });
    } catch (err) {
      console.log('Share error', err);
      Alert.alert('Share failed', 'Could not create or share the image.');
    }
  };

  return (
    <ViewShot
      ref={cardRef}
      collapsable={false}               // important for Android
      style={[styles.container, { backgroundColor: innerBackgroundColoring }]}
    >
      <Image
        source={{ uri: CLOUDINARY_BASE_HEALTH }}
        style={styles.image}
        transition={200}
        cachePolicy="immutable"
      />

      <View style={styles.container2}>
        <Text style={[styles.title, { color: innerTextColor }]}>
          Your Health Score
        </Text>

        <Text style={[styles.healthScoreText, { color: innerTextColor }]}>
          Follow your fitness plan consistently to improve your health score
        </Text>

        {/* Added: Today’s Steps (keeps your layout) */}
        

        <View style={styles.contents}>
          <GradeTabs innerTextColor={innerTextColor} grades={grades} />
        </View>
        <View style={styles.stepsRow}>
          <Text style={[styles.stepsLabel, { color: innerTextColor }]}>
            Today’s Steps:
          </Text>
          <Text style={[styles.stepsValue, { color: innerTextColor }]}>
            {Number(steps ?? 0).toLocaleString()} steps
          </Text>
        </View>
      </View>

      <View style={styles.shareContainer}>
        <TouchableOpacity onPress={shareComponentAsImage} style={styles.whatsappButton}>
          <FontAwesome name="share-alt" size={20} color="#fff" />
          <Text style={styles.buttonText}>Share Snapshot</Text>
        </TouchableOpacity>
      </View>
    </ViewShot>
  );
};

export default Content;

const styles = StyleSheet.create({
  container: {
    borderTopRightRadius: 25,
    borderTopLeftRadius: 25,
    bottom: 0,
    zIndex: 2,
    overflow: 'hidden',
  },
  container2: {
    borderTopRightRadius: 25,
    borderTopLeftRadius: 25,
  },
  title: {
    marginTop: 25,
    marginLeft: 25,
    fontSize: 19,
    fontFamily: 'PoppinsHeader',
  },
  healthScoreText: {
    fontFamily: 'Poppins',
    fontSize: 12,
    marginTop: 3,
    marginLeft: 26,
  },
  stepsRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 8,
    marginLeft: 26,
  },
  stepsLabel: {
    fontFamily: 'Poppins',
    fontSize: 12,
    opacity: 0.85,
    marginRight: 6,
  },
  stepsValue: {
    fontFamily: 'PoppinsHeader',
    fontSize: 13,
  },
  contents: {
    marginTop: 25,
  },
  image: {
    zIndex: 2,
    width: '100%',
    height: '40%',
  },
  shareContainer: {
    marginTop: 20,
    alignItems: 'center',
  },
  whatsappButton: {
    flexDirection: 'row',
    backgroundColor: '#25D366',
    padding: 12,
    borderRadius: 8,
    alignItems: 'center',
  },
  buttonText: {
    color: '#fff',
    marginLeft: 8,
    fontWeight: '600',
  },
});

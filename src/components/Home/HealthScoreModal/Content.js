import {
  View,
  Text,
  StyleSheet,
  Linking,
  Pressable,
  TouchableOpacity,
} from 'react-native';
import GradeTabs from './GradeTabs';
import { useContext, useEffect, useState } from 'react';
// import healthScore from '../../../../assets/images/healthScore.png';
import { AuthContext } from '../../../../utils/AuthContext';
import { FontAwesome } from '@expo/vector-icons';
import { Image } from 'expo-image';

const CLOUDINARY_BASE_HEALTH =
  'https://res.cloudinary.com/duuzix1zh/image/upload/v1726515710/healthScore_jpnrgg.png';
const Content = ({
  innerTextColor,
  textColor,
  backgroundColoring,
  innerBackgroundColoring,
}) => {
  const { getHealthScore, user,homeData } = useContext(AuthContext);

  const [grades, setGrades] = useState({
    A: false,
    B: false,
    C: false,
    D: false,
    E: false,
  });

  const [grade, setGrade] = useState('');

  useEffect(() => {
    const getHealthData = async () => {
      try {
        let id = user?._id;
        const healthScoreData = await homeData.healthScore;
        setGrade(healthScoreData.grade);
        console.log(healthScoreData.grade);
        setGrades((prevGrades) => ({
          ...prevGrades,
          [healthScoreData.grade]: true,
        }));
      } catch (error) {
        console.log(error);
      }
    };
    getHealthData();
  }, []);

  const gradeMessages = {
    A: `💯 I just scored an **A** on my health score in Fitness Space!
Feeling amazing and right on track!
Join me and see where you stand 💪🔥`,

    B: `🟩 I got a **B** on my health score today!
Still smashing goals and getting stronger 💥
Come track your progress with me on Fitness Space!`,

    C: `✅ Health Score: **C** – I'm doing good but there's room to grow!
Staying consistent and pushing forward 👊
Try Fitness Space and check your own score!`,

    D: `🟧 I got a **D** on my health score...
Not where I want to be, but I'm staying committed 💪
Join me on Fitness Space and let’s level up together!`,

    E: `⚠️ My health score is an **E** today 😬
Time to take things seriously and get back on track!
Wanna keep me accountable? Try Fitness Space with me.`,

    F: `🚨 Just scored an **F** on my health score.
It's a wake-up call — time to turn this around 🧠💥
Fitness Space is keeping me honest. Join me!`,
  };

  const message = gradeMessages[grade];

  const shareOnWhatsApp = () => {
    const url = `whatsapp://send?text=${encodeURIComponent(message)}`;
    Linking.openURL(url).catch(() => {
      alert('Make sure WhatsApp is installed on your device');
    });
  };

  return (
    <View
      style={[styles.container, { backgroundColor: innerBackgroundColoring }]}
    >
      <Image
        source={{ uri: CLOUDINARY_BASE_HEALTH }}
        style={styles.image}
        transition={200}
        cachePolicy='immutable'
      />
      <View style={styles.container2}>
        <Text
          style={[
            styles.title,
            {
              color: innerTextColor,
            },
          ]}
        >
          Your Health Score
        </Text>
        <Text style={[styles.healthScoreText, { color: innerTextColor }]}>
          Follow your fitness plan consistently to improve your health score
        </Text>
        <View style={styles.contents}>
          <GradeTabs innerTextColor={innerTextColor} grades={grades} />
        </View>
      </View>
      <View style={styles.shareContainer}>
        <TouchableOpacity
          onPress={shareOnWhatsApp}
          style={styles.whatsappButton}
        >
          <FontAwesome name='whatsapp' size={20} color='#fff' />
          <Text style={styles.buttonText}>Share on WhatsApp</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    // width: '100%',
    // height: '70%',
    borderTopRightRadius: 25,
    borderTopLeftRadius: 25,
    // bottom: '-60%',
    bottom: 0,
    zIndex: 2,
    backgroundColor: 'green',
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
  contents: {
    // height: '70%',
    marginTop: 25,
  },
  image: {
    zIndex: 2,
    width: '100%',
    height: '40%'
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

export default Content;

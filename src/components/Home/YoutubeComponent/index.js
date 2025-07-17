import {
  View,
  Text,
  StyleSheet,
  FlatList,
  Image,
  Pressable,
  LayoutAnimation,
} from 'react-native';
import React, { useCallback, useContext, useEffect, useState } from 'react';
import YoutubeIframe from 'react-native-youtube-iframe';
import { AuthContext } from '../../../../utils/AuthContext';

const YoutubeComponent = ({ textColor2 }) => {
  const { getSuggestedWorkouts,user } = useContext(AuthContext);
  const [videoIds, setVideoIds] = useState([]);

  // const videoIds = [
  //   {
  //     id: 1,
  //     title: "Arms",
  //     videoId: "https://m.youtube.com/watch?v=zXyfhoK-oKQ&pp=ygUuMzAgbWluIGJlbGx5IGZhdCB3b3Jrb3V0IGZvciBiZWdpbm5lcnMgIGZlbWFsZQ%3D%3D",
  //   },
  //   {
  //     id: 2,
  //     title: "Belly",
  //     videoId: "https://m.youtube.com/watch?v=09UN3UCv3ds&pp=ygUuMjAgbWludXRlcyBnbHV0ZXMgd29ya291dCBmb3IgYmVnaW5lZXJzIHdvbWVuIA%3D%3D",
  //   },
  //   {
  //     id: 3,
  //     title: "Waist",
  //     videoId: "https://m.youtube.com/watch?v=zXyfhoK-oKQ&pp=ygUuMzAgbWluIGJlbGx5IGZhdCB3b3Jrb3V0IGZvciBiZWdpbm5lcnMgIGZlbWFsZQ%3D%3D",
  //   },
  // ];

  useEffect(() => {
    const fetchData = async () => {
      try {
        const id = user?._id
        const workOutData = await getSuggestedWorkouts(id);
        setVideoIds(workOutData.suggestedWorkouts);
        console.log(workOutData.suggestedWorkouts);
      } catch (error) {
        console.log(error);
      }
    };
    fetchData();
  }, []);

  const extractVideoId = (url) => {
    const urlParams = new URL(url).searchParams;
    return urlParams.get('v');
  };

  const [videoId, setVideoId] = useState();
  const [playing, setPlaying] = useState(false);
  const [previewIsActive, setPreviewIsActive] = useState({
    1: true,
    2: false,
    3: false,
  });

  const onPreviewClick = useCallback((videoUrl, ID) => {
    LayoutAnimation.configureNext(LayoutAnimation.Presets.spring);
    setPreviewIsActive({
      1: false,
      2: false,
      3: false,
      [ID]: true,
    });
    setVideoId(extractVideoId(videoUrl));
    setPlaying(false); // Stop any currently playing video
  }, []);

  const onStateChanged = useCallback((state) => {
    if (state === 'ended') {
      setPlaying(false);
    }
    if (state === 'playing') {
      setPlaying(true);
    }
  }, []);

  return (
    <View>
      {/* <FlatList
        data={videoIds}
        scrollEnabled={false}
        contentContainerStyle={{
          flexDirection: 'row',
          marginTop: 10,
          marginLeft: 15,
        }}
        numColumns={3}
        renderItem={({ item }) => {
          const { videoId, title, id: ID } = item;
          const thumbnailUrl = `https://img.youtube.com/vi/${extractVideoId(
            videoId
          )}/hqdefault.jpg`;

          return (
            <Pressable
              style={[
                styles.youtubePreviewBackground,
                previewIsActive[ID] ? styles.youtubePreviewIsActive : '',
              ]}
              onPress={() => onPreviewClick(videoId, ID)}
              key={ID}
            >
              <Image
                source={{ uri: thumbnailUrl }}
                style={styles.youtubePreviewImage}
              />
              <Text style={styles.youtubePreviewTitle}>{title}</Text>
            </Pressable>
          );
        }}
        keyExtractor={(item) => item.id.toString()}
      /> */}
      <View style={styles.youtubeBackground}>
        <YoutubeIframe
          width='100%'
          height='100%'
          play={playing}
          videoId="CHEKaiiGjFw"
          onChangeState={onStateChanged}
        />
      </View>
      <Text style={[styles.message, { color: textColor2 }]}>Enjoy workout videos handpicked and endorsed by our expert Fitness Instructor</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  youtubeBackground: {
    borderRadius: 12,
    backgroundColor: 'gray',
    height: 200,
    // width: '92.5%',
    overflow: 'hidden',
    marginTop: 25,
    marginHorizontal: 20
  },
  youtubePreviewBackground: {
    borderRadius: 8,
    backgroundColor: 'black',
    height: 56,
    width: '27.5%',
    overflow: 'hidden',
    marginRight: '6%',
  },
  youtubePreviewIsActive: {
    borderWidth: 2,
    borderColor: '#E8A8FA',
    borderStyle: 'solid',
  },
  youtubePreviewImage: {
    opacity: 0.4,
    width: '100%',
    height: '100%',
  },
  youtubePreviewTitle: {
    fontFamily: 'PoppinsHeader',
    fontSize: 12.6,
    color: 'white',
    position: 'absolute',
    bottom: 3,
    left: 10,
  },
  message: {
    fontFamily: 'PoppinsHeader',
    fontSize: 13,
    marginTop: 10,
    marginHorizontal: 20,
  },
});

export default YoutubeComponent;

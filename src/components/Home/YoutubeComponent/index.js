import {
  View,
  Text,
  StyleSheet,
  FlatList,
  Image,
  Pressable,
} from 'react-native';
import React, { useEffect } from 'react';
import YoutubeIframe from 'react-native-youtube-iframe';

const YoutubeComponent = ({
  videoIds,
  videoId,
  playing,
  onStateChanged,
  onPreviewClick,
  previewIsActive,
}) => {

  return (
    <View>
      <View>
        <FlatList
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
            return (
              <Pressable
                style={[
                  styles.youtubePreviewBackground,
                  previewIsActive[ID] ? styles.youtubePreviewIsActive : '',
                ]}
                onPress={() => {
                  onPreviewClick(videoId, ID);
                }}
                key={ID}
              >
                <Image
                  source={{
                    uri: `https://img.youtube.com/vi/${videoId}/sddefault.jpg`,
                  }}
                  style={styles.youtubePreviewImage}
                />
                <Text style={styles.youtubePreviewTitle}>{title}</Text>
              </Pressable>
            );
          }}
          keyExtractor={item => item.id}
        />
      </View>

      <View style={styles.youtubeBackground}>
        <YoutubeIframe
          width={340}
          height={510}
          play={playing}
          videoId={!videoId ? videoIds[0].videoId : videoId}
          onChangeState={onStateChanged}
        />
      </View>   
    </View>
  );
};

const styles = StyleSheet.create({
  youtubeBackground: {
    borderRadius: 12,
    backgroundColor: 'gray',
    height: 190,
    width: '92.5%',
    overflow: 'hidden',
    marginTop: 25,
    marginLeft: 15,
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
});

export default YoutubeComponent;

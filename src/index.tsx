import { useRef, useState } from "react";
import {
  View,
  FlatList,
  Dimensions,
  StyleSheet,
  StatusBar,
  Text,
} from "react-native";
import VideoItem from "@/components/VideoItem";
import { User } from "@/types/types";
import USERS from "@assets/data/users.json";

const { width, height } = Dimensions.get("window");

export default function SwipeFeed() {
  const [activeUserIndex, setActiveUserIndex] = useState<number>(0);
  const [activeVideoIndex, setActiveVideoIndex] = useState<number>(0);

  const onViewableUsersChanged = useRef(
    ({ viewableItems }: { viewableItems: any[] }) => {
      if (viewableItems.length > 0) {
        setActiveUserIndex(viewableItems[0].index);
        setActiveVideoIndex(0); // reset à la vidéo principale
      }
    }
  );

  const onViewableVideosChanged = useRef(
    ({ viewableItems }: { viewableItems: any[] }) => {
      if (viewableItems.length > 0) {
        setActiveVideoIndex(viewableItems[0].index);
      }
    }
  );

  return (
    <FlatList
      data={USERS as User[]}
      pagingEnabled
      showsVerticalScrollIndicator={false}
      keyExtractor={(item) => item.id}
      onViewableItemsChanged={onViewableUsersChanged.current}
      viewabilityConfig={{ itemVisiblePercentThreshold: 80 }}
      renderItem={({ item, index: userIndex }) => (
        <View style={styles.userContainer}>
          <FlatList
            data={item.videos}
            horizontal
            pagingEnabled
            showsHorizontalScrollIndicator={false}
            keyExtractor={(video) => video.id}
            onViewableItemsChanged={onViewableVideosChanged.current}
            viewabilityConfig={{ itemVisiblePercentThreshold: 80 }}
            renderItem={({ item: video, index: videoIndex }) => (
              <View style={styles.videoContainer}>
                <VideoItem
                  uri={video.uri}
                  isActive={
                    userIndex === activeUserIndex &&
                    videoIndex === activeVideoIndex
                  }
                />

                {video.type === "main" && (
                  <Text style={styles.badge}>⭐ Vidéo principale</Text>
                )}
                {video.type === "challenge" && (
                  <Text style={styles.challengeBadge}>🏆 Défi</Text>
                )}
              </View>
            )}
          />
        </View>
      )}
    />
  );
};

const styles = StyleSheet.create({
  userContainer: {
    width,
    height,
  },
  videoContainer: {
    width,
    height,
    justifyContent: "center",
    alignItems: "center",
  },
  badge: {
    position: "absolute",
    top: 50,
    left: 20,
    color: "white",
    fontWeight: "bold",
    backgroundColor: "rgba(0,0,0,0.6)",
    padding: 8,
    borderRadius: 8,
  },
  challengeBadge: {
    position: "absolute",
    top: 50,
    right: 20,
    color: "white",
    fontWeight: "bold",
    backgroundColor: "rgba(255,165,0,0.8)",
    padding: 8,
    borderRadius: 8,
  },
});
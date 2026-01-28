import React from "react";
import { Video, ResizeMode  } from "expo-av";
import { Dimensions, StyleSheet } from "react-native";

const { width, height } = Dimensions.get("window");

interface VideoItemProps {
  uri: string;
  isActive: boolean;
}

export default function VideoItem({ uri, isActive }: VideoItemProps) {
  return (
    <Video
      source={{ uri }}
      style={styles.video}
      resizeMode={ResizeMode.COVER}
      shouldPlay={isActive}
      isLooping
    />
  );
};

const styles = StyleSheet.create({
  video: {
    width,
    height,
  },
});
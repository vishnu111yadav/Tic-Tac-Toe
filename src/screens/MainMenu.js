import { StyleSheet, Text, TouchableOpacity, View } from "react-native";
import React, { useState } from "react";
import constants from "expo-constants";
import { useFonts } from "expo-font";
import { Platform } from "react-native";
import i18n from "../Localization";
import { ACTIVE_OPACITY } from "../Design";

const MainMenu = ({ setPlay }) => {
  const [value, setValue] = useState("");

  const playGame = () => {
    setPlay(true);
  };

  return (
    <>
      <View style={styles.mainMenuView}>
        <Text style={styles.title}>{i18n.t("title")}</Text>
        <TouchableOpacity
          activeOpacity={ACTIVE_OPACITY}
          style={styles.button}
          onPress={playGame}
        >
          <Text style={styles.text}> {i18n.t("play")}</Text>
        </TouchableOpacity>
      </View>
    </>
  );
};
export default MainMenu;
const styles = StyleSheet.create({
  mainMenuView: {
    flex: 1,
    justifyContent: "center",
    marginTop: Platform.OS === "ios" ? 0 : constants.statusBarHeight,
    alignItems: "center",
  },
  title: {
    fontSize: 36,
    letterSpacing: 5,
    marginBottom: 65,
  },
  button: {
    borderRadius: 5,
    backgroundColor: "green",
  },
  text: {
    color: "white",
    fontSize: 20,
    paddingVertical: 8,
    paddingHorizontal: 35,
  },
});

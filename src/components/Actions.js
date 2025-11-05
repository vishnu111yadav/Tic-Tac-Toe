import { StyleSheet, Text, View, TouchableOpacity } from "react-native";
import React from "react";
import { BUTTON_RESTART_COLOR, BUTTON_CLEAR_SCORE_COLOR } from "../Design";

const Actions = ({ isRestart, restart, clearScore }) => {
  return (
    <View style={styles.view}>
      <View style={styles.viewRow}>
        {isRestart && (
          <TouchableOpacity
            style={[styles.button, styles.restart]}
            onPress={restart}
          >
            <Text style={styles.text}>Restart</Text>
          </TouchableOpacity>
        )}
        <TouchableOpacity
          style={[styles.button, styles.clearScore]}
          onPress={clearScore}
        >
          <Text style={styles.text}>Clear Score</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

export default Actions;

const styles = StyleSheet.create({
  view: {
    flexDirection: "column",
    alignItems: "center",
  },
  viewRow: {
    flexDirection: "row",
    justifyContent: "center",
  },
  button: {
    marginTop: 30,
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 5,
    marginHorizontal: 15,
  },
  restart: {
    backgroundColor: BUTTON_RESTART_COLOR,
  },
  clearScore: {
    backgroundColor: BUTTON_CLEAR_SCORE_COLOR,
  },
  text: {
    fontSize: 18,
    color: "white",
    fontWeight: "600",
  },
});

import React, { useState } from "react";
import {
  Dimensions,
  Image,
  Modal,
  Pressable,
  SafeAreaView,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from "react-native";

const screenWidth = Dimensions.get("window").width;
const imageSize = screenWidth / 3 - 20;

const images = [
  require("../assets/images/img1.jpeg"),
  require("../assets/images/img2.jpeg"),
  require("../assets/images/img3.jpeg"),
  require("../assets/images/img4.jpeg"),
  require("../assets/images/img5.jpeg"),
  require("../assets/images/img6.jpeg"),
];

export default function App() {
  const [modalVisible, setModalVisible] = useState(false);
  const [modalMessage, setModalMessage] = useState("");
  const [activeTab, setActiveTab] = useState<string>("");

  const showAlert = (message: string) => {
    setModalMessage(message);
    setModalVisible(true);
  };

  const handleTabPress = (tab: string) => {
    setActiveTab(tab);
    showAlert(`You pressed ${tab}`);
  };

  return (
    <SafeAreaView style={{ flex: 1 }}>
      <>
        <ScrollView
          style={styles.container}
          contentContainerStyle={{ paddingBottom: 0 }}
        >
          {/* HEADER */}
          <View style={styles.topHeader}>
            <Text style={styles.headerTitle}>Mobile Interface Layout</Text>
          </View>

          {/* PROFILE */}
          <View style={styles.profileSection}>
            <Image
              source={require("../assets/images/profile.jpeg")}
              style={styles.profileImage}
            />
            <Text style={styles.username}>@papago</Text>
          </View>

          {/* TWO BUTTONS WITH ACTIVE STATE */}
          <View style={styles.tabWrapper}>
            <Pressable
              style={({ pressed }) => [
                styles.fullTab,
                activeTab === "Button 1"
                  ? styles.activeLeftTab
                  : styles.leftTab,
                pressed && styles.pressedEffect,
              ]}
              onPress={() => handleTabPress("Button 1")}
            >
              <Text style={styles.tabText}>Button 1</Text>
            </Pressable>

            <Pressable
              style={({ pressed }) => [
                styles.fullTab,
                activeTab === "Button 2"
                  ? styles.activeRightTab
                  : styles.rightTab,
                pressed && styles.pressedEffect,
              ]}
              onPress={() => handleTabPress("Button 2")}
            >
              <Text style={styles.tabText}>Button 2</Text>
            </Pressable>
          </View>

          {/* GALLERY HEADER */}
          <View style={styles.middleHeader}>
            <Text style={styles.middleHeaderText}>Gallery Section</Text>
          </View>

          {/* GRID IMAGES */}
          <View style={styles.gridContainer}>
            {images.map((img, index) => (
              <Image
                key={index}
                source={img}
                style={[
                  styles.gridImage,
                  { width: imageSize, height: imageSize },
                ]}
              />
            ))}
          </View>

          {/* BOTTOM BUTTON */}
          <Pressable
            style={({ pressed }) => [
              styles.bottomButton,
              pressed && styles.pressedEffect,
            ]}
            onPress={() => showAlert("This is the bottom action button.")}
          >
            <Text style={styles.bottomText}>Bottom Button</Text>
          </Pressable>
        </ScrollView>

        {/* CUSTOM MODAL */}
        <Modal transparent animationType="fade" visible={modalVisible}>
          <View style={styles.modalOverlay}>
            <View style={styles.modalContainer}>
              {/* HEADER TIPIS TANPA TEXT */}
              <View style={styles.modalHeaderThin} />

              {/* BODY */}
              <View style={styles.modalBody}>
                <Text style={styles.modalMessage}>{modalMessage}</Text>
              </View>

              {/* OK BUTTON */}
              <Pressable
                style={({ pressed }) => [
                  styles.modalButton,
                  pressed && styles.pressedEffect,
                ]}
                onPress={() => setModalVisible(false)}
              >
                <Text style={styles.modalButtonText}>OK</Text>
              </Pressable>
            </View>
          </View>
        </Modal>
      </>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F3F1F8",
  },

  /* HEADER */
  topHeader: {
    backgroundColor: "#AEE3F5",
    paddingTop: 40,
    paddingBottom: 15,
    alignItems: "center",
  },

  headerTitle: {
    fontSize: 18,
    fontWeight: "700",
    color: "#2F4858",
  },

  /* PROFILE */
  profileSection: {
    alignItems: "center",
    paddingVertical: 25,
  },

  profileImage: {
    width: 130,
    height: 130,
    borderRadius: 15,
    marginBottom: 10,
  },

  username: {
    fontSize: 18,
    fontWeight: "600",
    color: "#6D6BA8",
  },

  /* BUTTON ROW */
  tabWrapper: {
    flexDirection: "row",
    width: "100%",
  },

  fullTab: {
    flex: 1,
    paddingVertical: 18,
    alignItems: "center",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.2,
    shadowRadius: 4,
    elevation: 5,
  },

  leftTab: {
    backgroundColor: "#C8A2FF",
  },

  rightTab: {
    backgroundColor: "#6EC6FF",
  },

  activeLeftTab: {
    backgroundColor: "#9B7AE0",
  },

  activeRightTab: {
    backgroundColor: "#4FA9E3",
  },

  tabText: {
    color: "white",
    fontWeight: "700",
  },

  /* GALLERY HEADER */
  middleHeader: {
    backgroundColor: "#AEE3F5",
    paddingVertical: 6,
    alignItems: "center",
    marginTop: 0,
  },

  middleHeaderText: {
    fontWeight: "700",
    fontSize: 15,
    color: "#2F4858",
  },

  /* GRID */
  gridContainer: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "space-between",
    paddingHorizontal: 15,
    paddingTop: 65,
    marginTop: 15,
  },

  gridImage: {
    marginBottom: 15,
    borderRadius: 15,
  },

  /* BOTTOM BUTTON */
  bottomButton: {
    backgroundColor: "#6EC6FF",
    padding: 25,
    alignItems: "center",
    marginTop: 65,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.2,
    shadowRadius: 4,
    elevation: 5,
  },

  bottomText: {
    color: "white",
    fontWeight: "700",
    fontSize: 16,
  },

  /* MODAL */
  modalOverlay: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.4)",
    justifyContent: "center",
    alignItems: "center",
  },

  modalContainer: {
    width: "80%",
    backgroundColor: "white",
    borderRadius: 18,
    overflow: "hidden",
  },

  modalHeaderThin: {
    height: 6,
    backgroundColor: "#C8A2FF",
  },

  modalBody: {
    padding: 25,
    alignItems: "center",
  },

  modalMessage: {
    fontSize: 15,
    textAlign: "center",
    color: "#333",
  },

  modalButton: {
    backgroundColor: "#6EC6FF",
    padding: 16,
    alignItems: "center",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.2,
    shadowRadius: 4,
    elevation: 5,
  },

  modalButtonText: {
    color: "white",
    fontWeight: "700",
  },

  pressedEffect: {
    opacity: 0.85,
    transform: [{ scale: 0.97 }],
  },
});

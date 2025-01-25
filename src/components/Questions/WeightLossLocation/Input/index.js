import { useEffect, useState } from "react";
import { View, Text, StyleSheet, Image, Pressable } from "react-native";
import belly from '../../../../../assets/images/belly.png';
import waist from '../../../../../assets/images/waist.png';
import thighs from '../../../../../assets/images/thighs.png';
import arms from '../../../../../assets/images/arms.png';
import face from '../../../../../assets/images/face.png'
import shoulders from '../../../../../assets/images/shoulders.png'
import glutes from '../../../../../assets/images/glutes.png'
import loveAngles from '../../../../../assets/images/loveAngles.png'
import general from '../../../../../assets/images/general.png'

const Tab = ({ src, title, active, setIsActive, name }) => {
  return (
    <Pressable
      style={[
        styles.tabContainer,
        { backgroundColor: active ? "#f2a412" : "white" },
      ]}
      onPress={() => {
        setIsActive((prev) => {
          const defaultValue = {
            belly: false,
            waist: false,
            face: false,
            thighs: false,
            arms: false,
            shoulders: false,
            glutes: false,
            loveAngles: false,
            general: false,
          };

          if (name === "belly") {
            if (active) return defaultValue;
            return {
              belly: true,
              waist: false,
              face: false,
              thighs: false,
              arms: false,
              shoulders: false,
              glutes: false,
              loveAngles: false,
              general: false,
            };
          }
          if (name === "waist") {
            if (active) return defaultValue;
            return {
              belly: false,
              waist: true,
              face: false,
              thighs: false,
              arms: false,
              shoulders: false,
              glutes: false,
              loveAngles: false,
              general: false,
            };
          }
          if (name === "face") {
            if (active) return defaultValue;

            return {
              belly: false,
              waist: false,
              face: true,
              thighs: false,
              arms: false,
              shoulders: false,
              glutes: false,
              loveAngles: false,
              general: false,
            };
          }
          if (name === "thighs") {
            if (active) return defaultValue;

            return {
              belly: false,
              waist: false,
              face: false,
              thighs: true,
              arms: false,
              shoulders: false,
              glutes: false,
              loveAngles: false,
              general: false,
            };
          }
          if (name === "arms") {
            if (active) return defaultValue;
            return {
              belly: false,
              waist: false,
              face: false,
              thighs: false,
              arms: true,
              shoulders: false,
              glutes: false,
              loveAngles: false,
              general: false,
            };
          }
          if (name === "shoulders") {
            if (active) return defaultValue;

            return {
              belly: false,
              waist: false,
              face: false,
              thighs: false,
              arms: false,
              shoulders: true,
              glutes: false,
              loveAngles: false,
              general: false,
            };
          }
          if (name === "glutes") {
            if (active) return defaultValue;
            return {
              belly: false,
              waist: false,
              face: false,
              thighs: false,
              arms: false,
              shoulders: false,
              glutes: true,
              loveAngles: false,
              general: false,
            };
          }
          if (name === "loveAngles") {
            if (active) return defaultValue;

            return {
              belly: false,
              waist: false,
              face: false,
              thighs: false,
              arms: false,
              shoulders: false,
              glutes: false,
              loveAngles: true,
              general: false,
            };
          }
          if (name === "general") {
            if (active) return defaultValue;
            return {
              belly: false,
              waist: false,
              face: false,
              thighs: false,
              arms: false,
              shoulders: false,
              glutes: false,
              loveAngles: false,
              general: true,
            };
          }
        });
      }}
    >
      <Image style={styles.image} source={src} />
      <Text style={styles.tabTitle}>{title}</Text>
    </Pressable>
  );
};

const Input = ({ setQuestionAnswers }) => {
  const [isActive, setIsActive] = useState({
    belly: false,
    waist: false,
    face: false,
    thighs: false,
    arms: false,
    shoulders: false,
    glutes: false,
    loveAngles: false,
    general: false,
  });

  useEffect(() => {
    let active;
    if (isActive.belly) active = "belly";
    if (isActive.waist) active = "waist";
    if (isActive.face) active = "face";
    if (isActive.thighs) active = "thighs";
    if (isActive.arms) active = "arms";
    if (isActive.shoulders) active = "shoulders";
    if (isActive.glutes) active = "glutes";
    if (isActive.loveAngles) active = "loveAngles";
    if (isActive.general) active = "general";
    if (
      isActive.belly === false &&
      isActive.waist === false &&
      isActive.face === false &&
      isActive.thighs === false &&
      isActive.arms === false &&
      isActive.shoulders === false &&
      isActive.glutes === false &&
      isActive.loveAngles === false &&
      isActive.general === false
    )
      active = "";

    setQuestionAnswers((prev) => {
      return {
        ...prev,
        weightLossLocation: active,
      };
    });
  }, [isActive]);

  return (
    <View style={styles.container}>
      <Text style={styles.title}>
        What parts of your body do you want to lose weight in?
      </Text>
      <View style={styles.tabsContainer}>
        <Tab
          title={"Belly"}
          name={"belly"}
          src={belly}
          active={isActive.belly}
          setIsActive={setIsActive}
        />
        <Tab
          title={"Waist"}
          name={"waist"}
          src={waist}
          active={isActive.waist}
          setIsActive={setIsActive}
        />
        <Tab
          title={"Face"}
          name={"face"}
          src={face}
          active={isActive.face}
          setIsActive={setIsActive}
        />
        <Tab
          title={"Thighs"}
          name={"thighs"}
          src={thighs}
          active={isActive.thighs}
          setIsActive={setIsActive}
        />
        <Tab
          title={"Arms"}
          name={"arms"}
          src={arms}
          active={isActive.arms}
          setIsActive={setIsActive}
        />
        <Tab
          title={"Shoulders"}
          name={"shoulders"}
          src={shoulders}
          active={isActive.shoulders}
          setIsActive={setIsActive}
        />
        <Tab
          title={"Glutes+"}
          name={"glutes"}
          src={glutes}
          active={isActive.glutes}
          setIsActive={setIsActive}
        />
        <Tab
          title={"Love Angles"}
          name={"loveAngles"}
          src={loveAngles}
          active={isActive.loveAngles}
          setIsActive={setIsActive}
        />
        <Tab
          title={"General"}
          name={"general"}
          src={general}
          active={isActive.general}
          setIsActive={setIsActive}
        />
      </View>
      <Text style={styles.reason}>
        <Text style={{ fontFamily: "PoppinsHeader" }}>Why do we ask? </Text>You
        will still see progress in other areas but we will streamline our plan
        to give you the most progress in these areas
      </Text>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    height: "97%",
    // backgroundColor: 'blue',
    paddingTop: 10,
  },
  title: {
    fontFamily: "PoppinsHeader",
    fontSize: 16,
    color: "white",
    marginBottom: 10,
    marginLeft: 30,
  },
  tabsContainer: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 30,
    marginHorizontal: 30,
    marginTop: 20,
    marginBottom: 20,
    justifyContent: "center",
  },
  tabContainer: {
    // backgroundColor: 'white',
    height: 80,
    width: 80,
    borderRadius: 15,
    overflow: "hidden",
    display: 'flex',
    flexDirection: "column",
    justifyContent: 'center',
    alignItems: 'center'
  },
  image: {
    width: 60,
    height: 60,
    // position: 'absolute',
    // right: 128,
  },
  tabTitle: {
    color: "black",
    textAlign: "center",
    fontFamily: "PoppinsHeader",
    fontSize: 10.8,
  },
  reason: {
    color: "#A6A6A6",
    fontSize: 14,
    fontFamily: "Poppins",
    marginHorizontal: 38,
    marginTop: 20
  },
});

export default Input;

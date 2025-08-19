import { StyleSheet, Text, View } from 'react-native';
import React, { useContext, useEffect, useMemo, useState } from 'react';
import { AnimatedCircularProgress } from 'react-native-circular-progress';
import { AuthContext } from '../../../../utils/AuthContext';
import { useIsFocused } from '@react-navigation/native';

const clamp01to100 = (val) => Math.max(0, Math.min(100, val));

const normalizePercent = (raw) => {
  if (raw == null) return 0;

  // Handle "75%", "75", 75, 0.75, "0.75"
  const asString = String(raw).trim();
  const hasPercentSign = asString.endsWith('%');
  let num = parseFloat(hasPercentSign ? asString.slice(0, -1) : asString);

  if (Number.isNaN(num)) return 0;

  // If it's 0–1, convert to 0–100
  if (!hasPercentSign && num <= 1) num = num * 100;

  return clamp01to100(num);
};

const HealthScore = ({ innerTextColor }) => {
  const { getHealthScore, user } = useContext(AuthContext);
  const [gradeRaw, setGradeRaw] = useState(null); // keep raw from API
  const isFocused = useIsFocused();

  useEffect(() => {
    if (!user || !isFocused) return;
    (async () => {
      try {
        const data = await getHealthScore(user._id);
        // Whatever the API returns:  "75%", "75", 75, 0.75, etc.
        setGradeRaw(data?.healthScorePercentage);
      } catch (error) {
        console.warn(error);
        setGradeRaw(null);
      }
    })();
  }, [user, isFocused, getHealthScore]);

  // Normalize once per change
  const grade = useMemo(() => normalizePercent(gradeRaw), [gradeRaw]);

  return (
    <View style={styles.container}>
      <View style={{ width: '100%' }}>
        <View style={styles.circleContainer}>
          <AnimatedCircularProgress
            size={65}
            width={7}
            fill={grade}              // <- always a number 0–100
            tintColor="#7FFF00"
            backgroundColor="#e0e0e0"
            rotation={0}
          >
            {(fill) => (
              <Text style={{ fontWeight: 'bold', color: innerTextColor }}>
                {`${Math.round(fill)}%`}
              </Text>
            )}
          </AnimatedCircularProgress>
          <Text
            style={{
              color: innerTextColor,
              fontSize: 10,
              fontFamily: 'Poppins',
              fontWeight: '600',
            }}
          >
            health score
          </Text>
        </View>
      </View>
    </View>
  );
};

export default HealthScore;

const styles = StyleSheet.create({
  container: {
    width: '31%',
    height: 110,
    backgroundColor: 'white',
    borderRadius: 15,
    padding: 10,
    flexDirection: 'row',
  },
  circleContainer: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
});

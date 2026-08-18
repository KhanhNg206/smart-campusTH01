import React, { useState } from 'react';
import {
  View,
  ScrollView,
  StyleSheet,
  Alert,
  useWindowDimensions,
  SafeAreaView,
} from 'react-native';

import Header from './components/Header';
import StudentProfile from './components/StudentProfile';
import SearchField from './components/SearchField';
import InfoCard from './components/InfoCard';
import ActionButton from './components/ActionButton';

export default function App() {
  const [search, setSearch] = useState('');
  const [saved, setSaved] = useState(false);

  const { width, height } = useWindowDimensions();

  const handleSave = () => {
    setSaved(true);

    Alert.alert(
      'SmartCampus',
      'Đã lưu hồ sơ sinh viên!'
    );
  };

  const handleView = () => {
    Alert.alert(
      'Thông tin',
      'Nguyễn Hà Nhật Khanh - DHKTPM19A'
    );
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <ScrollView
        style={styles.screen}
        contentContainerStyle={[
          styles.scrollContent,
          {
            minHeight: height,
          },
        ]}
        horizontal={false}
        showsVerticalScrollIndicator={false}
      >
        <View
          style={[
            styles.profileCard,
            {
              width: width - 24,
              minHeight: height - 24,
            },
          ]}
        >
          <Header />

          <StudentProfile />

          <SearchField
            value={search}
            onChangeText={setSearch}
          />

          <InfoCard />

          <View style={styles.buttonContainer}>
            <ActionButton
              title={
                saved
                  ? 'ĐÃ LƯU HỒ SƠ'
                  : 'LƯU HỒ SƠ'
              }
              onPress={handleSave}
              disabled={saved}
            />

            <ActionButton
              title="XEM THÔNG TIN"
              onPress={handleView}
            />
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#F5F7FA',
  },

  screen: {
    flex: 1,
    backgroundColor: '#F5F7FA',
  },

  scrollContent: {
    alignItems: 'center',
  },

  profileCard: {
    width: '100%',
    maxWidth: '100%',

    borderWidth: 2,
    borderColor: '#263238',
    borderRadius: 16,

    backgroundColor: '#FFFFFF',

    overflow: 'hidden',

    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 3,
    },
    shadowOpacity: 0.15,
    shadowRadius: 5,

    elevation: 4,
  },

  buttonContainer: {
    width: '100%',
    paddingHorizontal: 16,
    paddingTop: 16,
    paddingBottom: 16,
    gap: 10,
  },
});
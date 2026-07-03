// screens/JadwalPerHariScreen.js
// Halaman C: Jadwal per Hari — menggunakan SectionList, dikelompokkan per hari.
// Header setiap seksi (nama hari) diberi gaya berbeda dari item biasa.

import React from 'react';
import { View, Text, SectionList, StyleSheet } from 'react-native';
import { jadwalPerHari } from '../data/data';

function ItemJadwal({ item }) {
  return (
    <View style={styles.item}>
      <Text style={styles.matkul}>{item.matkul}</Text>
      <Text style={styles.detail}>
        Ruang {item.ruangan} · {item.jamMulai} – {item.jamSelesai}
      </Text>
    </View>
  );
}

function SectionHeader({ section }) {
  return (
    <View style={styles.sectionHeader}>
      <Text style={styles.sectionHeaderText}>{section.title}</Text>
    </View>
  );
}

export default function JadwalPerHariScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.pageTitle}>Jadwal per Hari</Text>
      <Text style={styles.pageSubtitle}>Jadwal Kuliah Mingguan</Text>

      <SectionList
        sections={jadwalPerHari}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => <ItemJadwal item={item} />}
        renderSectionHeader={({ section }) => <SectionHeader section={section} />}
        stickySectionHeadersEnabled
        contentContainerStyle={styles.contentContainer}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F2F2F7',
    paddingTop: 16,
  },
  pageTitle: {
    fontSize: 22,
    fontWeight: '700',
    textAlign: 'center',
    color: '#1C1C1E',
    marginBottom: 4,
  },
  pageSubtitle: {
    fontSize: 13,
    fontWeight: '600',
    color: '#6E6E73',
    marginHorizontal: 16,
    marginBottom: 4,
  },
  contentContainer: {
    paddingBottom: 24,
  },
  sectionHeader: {
    backgroundColor: '#3A3A3C',
    paddingVertical: 8,
    paddingHorizontal: 16,
  },
  sectionHeaderText: {
    color: '#FFFFFF',
    fontSize: 14,
    fontWeight: '700',
    letterSpacing: 0.5,
    textTransform: 'uppercase',
  },
  item: {
    backgroundColor: '#FFFFFF',
    marginHorizontal: 12,
    marginTop: 8,
    padding: 12,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: '#E5E5EA',
  },
  matkul: {
    fontSize: 15,
    fontWeight: '600',
    color: '#1C1C1E',
  },
  detail: {
    fontSize: 13,
    color: '#6E6E73',
    marginTop: 2,
  },
});

// screens/RingkasanMatkulScreen.js
// Halaman A: Ringkasan Mata Kuliah — dirender menggunakan .map()

import React from 'react';
import { View, Text, ScrollView, StyleSheet } from 'react-native';
import { mataKuliahList } from '../data/data';

export default function RingkasanMatkulScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.header}>Jadwal Kuliah</Text>
      <Text style={styles.subHeader}>Mata Kuliah Semester Ini</Text>

      <ScrollView contentContainerStyle={styles.list}>
        {/*
          Menggunakan .map() pada array statis `mataKuliahList`.
          Setiap item diberi `key` unik (item.id) sesuai ketentuan.
        */}
        {mataKuliahList.map((item) => (
          <View key={item.id} style={styles.card}>
            <Text style={styles.namaMatkul}>{item.nama}</Text>
            <Text style={styles.detail}>
              {item.kode} · {item.sks} SKS · {item.dosen}
            </Text>
          </View>
        ))}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F2F2F7',
    paddingTop: 16,
  },
  header: {
    fontSize: 22,
    fontWeight: '700',
    textAlign: 'center',
    color: '#1C1C1E',
    marginBottom: 12,
  },
  subHeader: {
    fontSize: 14,
    fontWeight: '600',
    color: '#6E6E73',
    marginHorizontal: 16,
    marginBottom: 8,
  },
  list: {
    paddingHorizontal: 16,
    paddingBottom: 24,
  },
  card: {
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    padding: 14,
    marginBottom: 10,
    shadowColor: '#000',
    shadowOpacity: 0.05,
    shadowRadius: 4,
    shadowOffset: { width: 0, height: 2 },
    elevation: 1,
  },
  namaMatkul: {
    fontSize: 16,
    fontWeight: '600',
    color: '#1C1C1E',
    marginBottom: 4,
  },
  detail: {
    fontSize: 13,
    color: '#6E6E73',
  },
});

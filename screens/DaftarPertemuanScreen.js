// screens/DaftarPertemuanScreen.js
// Halaman B: Daftar Pertemuan — menggunakan FlatList dengan 4 props wajib:
// keyExtractor, ItemSeparatorComponent, ListHeaderComponent, ListEmptyComponent

import React from 'react';
import { View, Text, FlatList, StyleSheet } from 'react-native';
import { pertemuanList } from '../data/data';

// Ganti array ini jadi [] untuk melihat tampilan ListEmptyComponent beraksi.
const DATA = pertemuanList;

function ItemPertemuan({ item }) {
  return (
    <View style={styles.item}>
      <Text style={styles.matkul}>
        {item.matkul} — Pertemuan {item.pertemuanKe}
      </Text>
      <Text style={styles.detail}>
        {item.topik} · {item.tanggal}
      </Text>
    </View>
  );
}

function Separator() {
  return <View style={styles.separator} />;
}

function ListHeader() {
  return (
    <View style={styles.listHeader}>
      <Text style={styles.listHeaderTitle}>Daftar Pertemuan</Text>
      <Text style={styles.listHeaderSubtitle}>
        Total {DATA.length} pertemuan · Semester Ganjil
      </Text>
    </View>
  );
}

function ListEmpty() {
  return (
    <View style={styles.emptyContainer}>
      <Text style={styles.emptyText}>Belum ada data pertemuan.</Text>
    </View>
  );
}

export default function DaftarPertemuanScreen() {
  return (
    <View style={styles.container}>
      <FlatList
        data={DATA}
        renderItem={({ item }) => <ItemPertemuan item={item} />}
        keyExtractor={(item) => item.id}
        ItemSeparatorComponent={Separator}
        ListHeaderComponent={ListHeader}
        ListEmptyComponent={ListEmpty}
        contentContainerStyle={
          DATA.length === 0 ? styles.emptyContentContainer : styles.contentContainer
        }
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F2F2F7',
  },
  contentContainer: {
    paddingBottom: 24,
  },
  emptyContentContainer: {
    flexGrow: 1,
  },
  listHeader: {
    paddingHorizontal: 16,
    paddingTop: 16,
    paddingBottom: 12,
    backgroundColor: '#F2F2F7',
  },
  listHeaderTitle: {
    fontSize: 20,
    fontWeight: '700',
    color: '#1C1C1E',
  },
  listHeaderSubtitle: {
    fontSize: 13,
    color: '#6E6E73',
    marginTop: 2,
  },
  item: {
    backgroundColor: '#FFFFFF',
    paddingVertical: 12,
    paddingHorizontal: 16,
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
  separator: {
    height: 1,
    backgroundColor: '#E5E5EA',
    marginLeft: 16,
  },
  emptyContainer: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingTop: 60,
  },
  emptyText: {
    fontSize: 14,
    color: '#8E8E93',
  },
});

import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TextInput,
  TouchableOpacity,
  SafeAreaView,
  FlatList,
} from 'react-native';
import { useRouter, useLocalSearchParams } from 'expo-router';
import { Search, Filter, Folder, X } from 'lucide-react-native';
import { AppHeaderMobile } from '../../src/components/mobile/AppHeaderMobile';
import { DocumentCardMobile } from '../../src/components/mobile/DocumentCardMobile';
import { documentsData, categoriesData } from '../../src/services/mobileData';
import { DocumentStatus, CategoryId } from '../../src/lib/types';
import { colors } from '../../src/theme/colors';

export default function DocumentsScreen() {
  const router = useRouter();
  const params = useLocalSearchParams();
  const [search, setSearch] = useState('');
  const [selectedStatus, setSelectedStatus] = useState<DocumentStatus | 'all'>('all');
  const [selectedCategory, setSelectedCategory] = useState<CategoryId | 'all'>('all');

  const categoryParam = params['category'];

  useEffect(() => {
    if (categoryParam && typeof categoryParam === 'string') {
      setSelectedCategory(categoryParam as CategoryId);
    }
  }, [categoryParam]);

  const filteredDocs = documentsData.filter((doc) => {
    const matchesSearch =
      doc.title.toLowerCase().includes(search.toLowerCase()) ||
      doc.sender.toLowerCase().includes(search.toLowerCase());
    const matchesStatus = selectedStatus === 'all' || doc.status === selectedStatus;
    const matchesCategory = selectedCategory === 'all' || doc.category === selectedCategory;

    return matchesSearch && matchesStatus && matchesCategory;
  });

  return (
    <SafeAreaView style={styles.safeArea}>
      <AppHeaderMobile title="Documents" subtitle="Directory & Archives" />

      <View style={styles.container}>
        {/* Search Bar */}
        <View style={styles.searchWrapper}>
          <View style={styles.searchBox}>
            <Search size={18} color={colors.textMuted} />
            <TextInput
              style={styles.searchInput}
              placeholder="Search by title, sender, ID..."
              placeholderTextColor={colors.textMuted}
              value={search}
              onChangeText={setSearch}
            />
            {search.length > 0 && (
              <TouchableOpacity onPress={() => setSearch('')}>
                <X size={16} color={colors.textMuted} />
              </TouchableOpacity>
            )}
          </View>
        </View>

        {/* Status Filter Chips */}
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          style={styles.filterScroll}
          contentContainerStyle={styles.filterContent}
        >
          <TouchableOpacity
            style={[
              styles.statusPill,
              selectedStatus === 'all' && styles.statusPillActive,
            ]}
            onPress={() => setSelectedStatus('all')}
          >
            <Text
              style={[
                styles.statusText,
                selectedStatus === 'all' && styles.statusTextActive,
              ]}
            >
              All Statuses
            </Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={[
              styles.statusPill,
              selectedStatus === 'action_required' && styles.statusPillActive,
            ]}
            onPress={() => setSelectedStatus('action_required')}
          >
            <Text
              style={[
                styles.statusText,
                selectedStatus === 'action_required' && styles.statusTextActive,
              ]}
            >
              Action Required
            </Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={[
              styles.statusPill,
              selectedStatus === 'waiting' && styles.statusPillActive,
            ]}
            onPress={() => setSelectedStatus('waiting')}
          >
            <Text
              style={[
                styles.statusText,
                selectedStatus === 'waiting' && styles.statusTextActive,
              ]}
            >
              Pending
            </Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={[
              styles.statusPill,
              selectedStatus === 'completed' && styles.statusPillActive,
            ]}
            onPress={() => setSelectedStatus('completed')}
          >
            <Text
              style={[
                styles.statusText,
                selectedStatus === 'completed' && styles.statusTextActive,
              ]}
            >
              Completed
            </Text>
          </TouchableOpacity>
        </ScrollView>

        {/* Category Filter Pills */}
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          style={styles.catFilterScroll}
          contentContainerStyle={styles.filterContent}
        >
          <TouchableOpacity
            style={[
              styles.catChip,
              selectedCategory === 'all' && styles.catChipActive,
            ]}
            onPress={() => setSelectedCategory('all')}
          >
            <Text
              style={[
                styles.catChipText,
                selectedCategory === 'all' && styles.catChipTextActive,
              ]}
            >
              All Categories
            </Text>
          </TouchableOpacity>

          {categoriesData.map((cat) => (
            <TouchableOpacity
              key={cat.id}
              style={[
                styles.catChip,
                selectedCategory === cat.id && styles.catChipActive,
              ]}
              onPress={() => setSelectedCategory(cat.id)}
            >
              <Text
                style={[
                  styles.catChipText,
                  selectedCategory === cat.id && styles.catChipTextActive,
                ]}
              >
                {cat.label}
              </Text>
            </TouchableOpacity>
          ))}
        </ScrollView>

        {/* Count Summary Header */}
        <View style={styles.resultsHeader}>
          <Text style={styles.resultsCount}>
            Showing <Text style={styles.boldText}>{filteredDocs.length}</Text> documents
          </Text>
          {(selectedCategory !== 'all' || selectedStatus !== 'all' || search) && (
            <TouchableOpacity
              style={styles.clearFilters}
              onPress={() => {
                setSearch('');
                setSelectedStatus('all');
                setSelectedCategory('all');
              }}
            >
              <Text style={styles.clearFiltersText}>Reset filters</Text>
            </TouchableOpacity>
          )}
        </View>

        {/* Document List Feed */}
        <FlatList
          data={filteredDocs}
          keyExtractor={(item) => item.id}
          renderItem={({ item }) => (
            <DocumentCardMobile
              document={item}
              onPress={() => router.push(`/document/${item.id}`)}
            />
          )}
          contentContainerStyle={styles.listContent}
          showsVerticalScrollIndicator={false}
          ListEmptyComponent={
            <View style={styles.emptyContainer}>
              <Folder size={40} color={colors.textMuted} />
              <Text style={styles.emptyTitle}>No documents found</Text>
              <Text style={styles.emptyDesc}>
                Try adjusting your search criteria or category filter.
              </Text>
            </View>
          }
        />
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: colors.surface,
  },
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  searchWrapper: {
    paddingHorizontal: 16,
    paddingTop: 12,
    paddingBottom: 8,
  },
  searchBox: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.surface,
    borderRadius: 12,
    paddingHorizontal: 12,
    height: 44,
    borderWidth: 1,
    borderColor: colors.border,
    gap: 8,
  },
  searchInput: {
    flex: 1,
    fontSize: 14,
    color: colors.text,
  },
  filterScroll: {
    maxHeight: 40,
    marginBottom: 4,
  },
  catFilterScroll: {
    maxHeight: 40,
    marginBottom: 8,
  },
  filterContent: {
    paddingHorizontal: 16,
    gap: 8,
    alignItems: 'center',
  },
  statusPill: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 16,
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.borderLight,
  },
  statusPillActive: {
    backgroundColor: colors.primary,
    borderColor: colors.primary,
  },
  statusText: {
    fontSize: 12,
    fontWeight: '600',
    color: colors.textSecondary,
  },
  statusTextActive: {
    color: '#ffffff',
  },
  catChip: {
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 12,
    backgroundColor: colors.background,
    borderWidth: 1,
    borderColor: colors.border,
  },
  catChipActive: {
    backgroundColor: colors.primaryLight,
    borderColor: colors.primary,
  },
  catChipText: {
    fontSize: 11,
    fontWeight: '600',
    color: colors.textMuted,
  },
  catChipTextActive: {
    color: colors.primary,
  },
  resultsHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    paddingVertical: 8,
  },
  resultsCount: {
    fontSize: 13,
    color: colors.textSecondary,
  },
  boldText: {
    fontWeight: '700',
    color: colors.text,
  },
  clearFilters: {
    paddingVertical: 2,
  },
  clearFiltersText: {
    fontSize: 12,
    fontWeight: '600',
    color: colors.primary,
  },
  listContent: {
    padding: 16,
    paddingTop: 4,
  },
  emptyContainer: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 60,
  },
  emptyTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: colors.text,
    marginTop: 12,
    marginBottom: 4,
  },
  emptyDesc: {
    fontSize: 13,
    color: colors.textMuted,
    textAlign: 'center',
  },
});

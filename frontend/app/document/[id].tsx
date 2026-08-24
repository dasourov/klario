import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  SafeAreaView,
  Share,
} from 'react-native';
import { useLocalSearchParams, useRouter } from 'expo-router';
import {
  ArrowLeft,
  Share2,
  Globe,
  Sparkles,
  FileText,
  CheckCircle2,
  ShieldCheck,
  Calendar,
  Building,
  Eye,
  EyeOff,
} from 'lucide-react-native';
import { documentsData } from '../../src/services/mobileData';
import { StatusBadgeMobile } from '../../src/components/mobile/StatusBadgeMobile';
import { colors } from '../../src/theme/colors';

export default function DocumentDetailScreen() {
  const router = useRouter();
  const { id } = useLocalSearchParams();
  const [activeTab, setActiveTab] = useState<'insights' | 'translation' | 'facts'>('insights');
  const [showMasked, setShowMasked] = useState(false);

  const doc = documentsData.find((d) => d.id === id) ?? documentsData[0]!;

  const handleShare = async () => {
    try {
      await Share.share({
        title: doc.title,
        message: `Klario Document Summary:\n${doc.title}\nSender: ${doc.sender}\n\nSummary:\n${doc.insights.summary}`,
      });
    } catch (e) {
      console.log(e);
    }
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      {/* Top Header Bar */}
      <View style={styles.headerBar}>
        <TouchableOpacity
          style={styles.backButton}
          onPress={() => router.back()}
          activeOpacity={0.7}
        >
          <ArrowLeft size={20} color={colors.text} />
        </TouchableOpacity>
        <Text style={styles.headerTitle} numberOfLines={1}>
          {doc.title}
        </Text>
        <TouchableOpacity
          style={styles.shareOption}
          onPress={handleShare}
          activeOpacity={0.7}
        >
          <Share2 size={18} color={colors.text} />
        </TouchableOpacity>
      </View>

      <ScrollView
        style={styles.container}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {/* Document Meta Banner */}
        <View style={styles.metaBanner}>
          <StatusBadgeMobile status={doc.status} />
          <Text style={styles.docTitle}>{doc.title}</Text>
          
          <View style={styles.metaRow}>
            <View style={styles.metaItem}>
              <Building size={14} color={colors.primary} />
              <Text style={styles.metaSender}>{doc.sender}</Text>
            </View>
            <View style={styles.metaItem}>
              <Calendar size={14} color={colors.textMuted} />
              <Text style={styles.metaDate}>
                {new Date(doc.receivedAt).toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' })}
              </Text>
            </View>
          </View>
        </View>

        {/* Segmented Control Tabs */}
        <View style={styles.tabContainer}>
          <TouchableOpacity
            style={[styles.tabButton, activeTab === 'insights' && styles.tabButtonActive]}
            onPress={() => setActiveTab('insights')}
            activeOpacity={0.8}
          >
            <Sparkles size={14} color={activeTab === 'insights' ? colors.primary : colors.textMuted} />
            <Text style={[styles.tabText, activeTab === 'insights' && styles.tabTextActive]}>
              AI Insights
            </Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={[styles.tabButton, activeTab === 'translation' && styles.tabButtonActive]}
            onPress={() => setActiveTab('translation')}
            activeOpacity={0.8}
          >
            <Globe size={14} color={activeTab === 'translation' ? colors.primary : colors.textMuted} />
            <Text style={[styles.tabText, activeTab === 'translation' && styles.tabTextActive]}>
              Translation
            </Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={[styles.tabButton, activeTab === 'facts' && styles.tabButtonActive]}
            onPress={() => setActiveTab('facts')}
            activeOpacity={0.8}
          >
            <FileText size={14} color={activeTab === 'facts' ? colors.primary : colors.textMuted} />
            <Text style={[styles.tabText, activeTab === 'facts' && styles.tabTextActive]}>
              Key Facts
            </Text>
          </TouchableOpacity>
        </View>

        {/* TAB 1: AI INSIGHTS */}
        {activeTab === 'insights' && (
          <View style={styles.tabContent}>
            {/* AI Summary Box */}
            <View style={styles.insightBox}>
              <View style={styles.boxHeader}>
                <Sparkles size={16} color={colors.primary} />
                <Text style={styles.boxTitle}>AI Summary</Text>
              </View>
              <Text style={styles.boxDesc}>{doc.insights.summary}</Text>
            </View>

            {/* Next Steps Checklist */}
            {doc.insights.nextSteps.length > 0 && (
              <View style={styles.sectionCard}>
                <Text style={styles.sectionHeaderTitle}>Recommended Next Steps</Text>
                {doc.insights.nextSteps.map((step, idx) => (
                  <View key={idx} style={styles.stepRow}>
                    <CheckCircle2 size={16} color={colors.primary} style={{ marginTop: 2 }} />
                    <Text style={styles.stepText}>{step}</Text>
                  </View>
                ))}
              </View>
            )}

            {/* Privacy Shield & Masked Fields */}
            {doc.protectedFields.length > 0 && (
              <View style={styles.privacyCard}>
                <View style={styles.privacyHeader}>
                  <View style={styles.privacyTitleRow}>
                    <ShieldCheck size={18} color={colors.primary} />
                    <Text style={styles.privacyTitle}>On-Device Privacy Shield</Text>
                  </View>
                  <TouchableOpacity
                    style={styles.toggleMaskBtn}
                    onPress={() => setShowMasked(!showMasked)}
                  >
                    {showMasked ? <EyeOff size={14} color={colors.primary} /> : <Eye size={14} color={colors.primary} />}
                    <Text style={styles.toggleMaskText}>{showMasked ? 'Hide' : 'Reveal'}</Text>
                  </TouchableOpacity>
                </View>

                {doc.protectedFields.map((field, idx) => (
                  <View key={idx} style={styles.fieldRow}>
                    <Text style={styles.fieldLabel}>{field.label}</Text>
                    <Text style={styles.fieldValue}>
                      {showMasked ? 'DE89 3704 0044 0532 1482' : field.masked}
                    </Text>
                  </View>
                ))}
              </View>
            )}
          </View>
        )}

        {/* TAB 2: TRANSLATION */}
        {activeTab === 'translation' && (
          <View style={styles.tabContent}>
            <View style={styles.transBox}>
              <View style={styles.transHeader}>
                <Text style={styles.langLabel}>Original (German)</Text>
              </View>
              <Text style={styles.transBody}>{doc.originalText}</Text>
            </View>

            <View style={[styles.transBox, styles.transBoxPrimary]}>
              <View style={styles.transHeader}>
                <Globe size={14} color={colors.primary} />
                <Text style={[styles.langLabel, { color: colors.primary }]}>AI English Translation</Text>
              </View>
              <Text style={styles.transBody}>{doc.translatedText}</Text>
            </View>
          </View>
        )}

        {/* TAB 3: KEY FACTS */}
        {activeTab === 'facts' && (
          <View style={styles.tabContent}>
            <View style={styles.sectionCard}>
              <Text style={styles.sectionHeaderTitle}>Extracted Information</Text>
              {doc.insights.important.map((item, idx) => (
                <View key={idx} style={styles.factRow}>
                  <Text style={styles.factLabel}>{item.label}</Text>
                  <Text style={styles.factValue}>{item.value}</Text>
                </View>
              ))}
            </View>

            <View style={styles.sectionCard}>
              <Text style={styles.sectionHeaderTitle}>Document Metadata</Text>
              <View style={styles.factRow}>
                <Text style={styles.factLabel}>Page Count</Text>
                <Text style={styles.factValue}>{doc.pages} pages</Text>
              </View>
              <View style={styles.factRow}>
                <Text style={styles.factLabel}>Document Category</Text>
                <Text style={styles.factValue}>{doc.category.toUpperCase()}</Text>
              </View>
              <View style={styles.factRow}>
                <Text style={styles.factLabel}>Language</Text>
                <Text style={styles.factValue}>{doc.language === 'de' ? 'German (Deutsch)' : 'English'}</Text>
              </View>
            </View>
          </View>
        )}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: colors.surface,
  },
  headerBar: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    paddingVertical: 12,
    backgroundColor: colors.surface,
    borderBottomWidth: 1,
    borderBottomColor: colors.borderLight,
  },
  backButton: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: colors.background,
    alignItems: 'center',
    justifyContent: 'center',
  },
  headerTitle: {
    flex: 1,
    fontSize: 15,
    fontWeight: '700',
    color: colors.text,
    textAlign: 'center',
    marginHorizontal: 12,
  },
  shareOption: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: colors.background,
    alignItems: 'center',
    justifyContent: 'center',
  },
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  scrollContent: {
    padding: 16,
    paddingBottom: 32,
  },
  metaBanner: {
    backgroundColor: colors.surface,
    borderRadius: 16,
    padding: 16,
    marginBottom: 16,
    borderWidth: 1,
    borderColor: colors.borderLight,
  },
  docTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: colors.text,
    marginTop: 10,
    marginBottom: 8,
    lineHeight: 24,
  },
  metaRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 16,
    marginTop: 4,
  },
  metaItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  metaSender: {
    fontSize: 13,
    fontWeight: '600',
    color: colors.primary,
  },
  metaDate: {
    fontSize: 12,
    color: colors.textMuted,
  },
  tabContainer: {
    flexDirection: 'row',
    backgroundColor: colors.surface,
    borderRadius: 12,
    padding: 4,
    marginBottom: 16,
    borderWidth: 1,
    borderColor: colors.borderLight,
  },
  tabButton: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 6,
    paddingVertical: 10,
    borderRadius: 8,
  },
  tabButtonActive: {
    backgroundColor: colors.primaryLight,
  },
  tabText: {
    fontSize: 12,
    fontWeight: '600',
    color: colors.textMuted,
  },
  tabTextActive: {
    color: colors.primary,
  },
  tabContent: {
    gap: 16,
  },
  insightBox: {
    backgroundColor: colors.surface,
    borderRadius: 14,
    padding: 16,
    borderWidth: 1,
    borderColor: colors.borderLight,
  },
  boxHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    marginBottom: 8,
  },
  boxTitle: {
    fontSize: 14,
    fontWeight: '700',
    color: colors.text,
  },
  boxDesc: {
    fontSize: 14,
    color: colors.textSecondary,
    lineHeight: 22,
  },
  sectionCard: {
    backgroundColor: colors.surface,
    borderRadius: 14,
    padding: 16,
    borderWidth: 1,
    borderColor: colors.borderLight,
  },
  sectionHeaderTitle: {
    fontSize: 14,
    fontWeight: '700',
    color: colors.text,
    marginBottom: 12,
  },
  stepRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 10,
    marginBottom: 10,
  },
  stepText: {
    flex: 1,
    fontSize: 13,
    color: colors.textSecondary,
    lineHeight: 18,
  },
  privacyCard: {
    backgroundColor: colors.surface,
    borderRadius: 14,
    padding: 16,
    borderWidth: 1,
    borderColor: colors.primaryLight,
  },
  privacyHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 12,
  },
  privacyTitleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  privacyTitle: {
    fontSize: 14,
    fontWeight: '700',
    color: colors.text,
  },
  toggleMaskBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    backgroundColor: colors.primaryLight,
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 8,
  },
  toggleMaskText: {
    fontSize: 11,
    fontWeight: '600',
    color: colors.primary,
  },
  fieldRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: 8,
    borderBottomWidth: 1,
    borderBottomColor: colors.borderLight,
  },
  fieldLabel: {
    fontSize: 13,
    color: colors.textSecondary,
  },
  fieldValue: {
    fontSize: 13,
    fontWeight: '600',
    color: colors.text,
  },
  transBox: {
    backgroundColor: colors.surface,
    borderRadius: 14,
    padding: 16,
    borderWidth: 1,
    borderColor: colors.borderLight,
  },
  transBoxPrimary: {
    borderColor: colors.primaryLight,
  },
  transHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    marginBottom: 8,
  },
  langLabel: {
    fontSize: 12,
    fontWeight: '700',
    color: colors.textMuted,
    textTransform: 'uppercase',
  },
  transBody: {
    fontSize: 14,
    color: colors.text,
    lineHeight: 22,
  },
  factRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: 8,
    borderBottomWidth: 1,
    borderBottomColor: colors.borderLight,
  },
  factLabel: {
    fontSize: 13,
    color: colors.textSecondary,
  },
  factValue: {
    fontSize: 13,
    fontWeight: '600',
    color: colors.text,
  },
});

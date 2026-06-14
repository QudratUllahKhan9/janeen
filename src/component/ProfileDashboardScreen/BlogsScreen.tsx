import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  SafeAreaView,
  ScrollView,
  TouchableOpacity,
  StatusBar,
  Image,
  Dimensions,
  ActivityIndicator,
  Modal,
  TextInput,
  Alert
} from 'react-native';

// Vector Icons & Image Picker
import Ionicons from 'react-native-vector-icons/Ionicons';
import Feather from 'react-native-vector-icons/Feather';
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { launchImageLibrary } from 'react-native-image-picker'; // 👈 For image uploads

const { width, height } = Dimensions.get('window');

const COLORS = {
  primaryGreen: '#0A9D6A',
  darkGreenText: '#006D5B',
  lightGreenBg: '#F2FAF6',
  white: '#FFFFFF',
  textDark: '#333333',
  textGrey: '#666666',
  borderGrey: '#E0EAE5',
  tagBg: '#FFFFFF',
  tagBorder: '#C2D8C2',
  adminNoteBg: '#000000',
  editRed: '#A62626',
  modalBodyBg: '#008F1F',
  modalInputBorder: '#FFFFFF',
  detailViewBg: '#FFFFFF',
};

const EditorStyleBtn = ({ label }) => (
  <TouchableOpacity style={styles.editorTextBtn} activeOpacity={0.6}>
    <Text style={styles.editorTextLabel}>{label}</Text>
  </TouchableOpacity>
);

const BlogsScreen = ({ navigation, route }) => {
  // App States
  const [blogs, setBlogs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [selectedBlog, setSelectedBlog] = useState(null);
  const [submitLoading, setSubmitLoading] = useState(false); // Modal submission loader

  // Detail View States
  const [showDetailModal, setShowDetailModal] = useState(false);
  const [detailLoading, setDetailLoading] = useState(false);

  // Form Fields States (Create/Edit Blog)
  const [blogTitle, setBlogTitle] = useState('');
  const [blogContent, setBlogContent] = useState('');
  const [selectedBlogCategory, setSelectedBlogCategory] = useState('Pregnancy');
  const [showCategoryDropdown, setShowCategoryDropdown] = useState(false);
  
  // 📸 Image Upload States
  const [thumbnailFile, setThumbnailFile] = useState(null);
  const [thumbnailPreview, setThumbnailPreview] = useState('');
  
  // Storage States
  const [token, setToken] = useState('');
  const [loggedInUserId, setLoggedInUserId] = useState(''); 
  const [isTokenLoaded, setIsTokenLoaded] = useState(false); 
  
  const categories = ['All', 'Pregnancy', 'Parenting', 'Child Health', 'Nutrition', 'Other'];
  const modalCategories = ['Pregnancy', 'Parenting', 'Child Health', 'Nutrition', 'Other'];

  const categoryImages = {
    Pregnancy: 'https://plus.unsplash.com/premium_photo-1661375236848-15faed2ad370?fm=jpg&q=60&w=600',
    Parenting: 'https://www.unicef.org/parenting/sites/unicef.org.parenting/files/styles/hero_extended/public/thumbnail_AdobeStock_527959482.jpg.webp',
    'Child Health': 'https://cdn.stocksnap.io/img-thumbs/960w/kids-playing_84NQDCMJNE.jpg',
  };

  const BASE_URL = "http://10.57.233.21:8080";

  // 1️⃣ Credentials Loader
  useEffect(() => {
    const loadStorageData = async () => {
      try {
        const savedToken = await AsyncStorage.getItem('token');
        const savedUserId = await AsyncStorage.getItem('userId');

        if (savedToken) setToken(savedToken);
        if (savedUserId) setLoggedInUserId(savedUserId);
      } catch (error) {
        console.error('Failed to load credentials from AsyncStorage:', error);
      } finally {
        setIsTokenLoaded(true); 
      }
    };
    loadStorageData();
  }, []);

  // 2️⃣ Initial Get Feed
  useEffect(() => {
    fetchBlogs();
  }, []);

  const fetchBlogs = async () => {
    setLoading(true);
    try {
      const response = await fetch(`${BASE_URL}/api/v1/blogs/`);
      const result = await response.json();
      if (result.success || result.data) {
        setBlogs(result.data || result);
      }
    } catch (error) {
      console.error('Error fetching blogs:', error);
      Alert.alert('Error', 'Failed to load blogs from backend server.');
    } finally {
      setLoading(false);
    }
  };

  const fetchBlogDetails = async (slug) => {
    setDetailLoading(true);
    setShowDetailModal(true);
    try {
      const response = await fetch(`${BASE_URL}/api/v1/blogs/${slug}`, {
        method: 'GET',
        headers: { 
          'Authorization': `Bearer ${token}`,
          'Content-Type': 'application/json'
        },
      });
      const result = await response.json();
      if (result.success && result.data) {
        setSelectedBlog(result.data);
      }
    } catch (error) {
      console.error('Error fetching single blog:', error);
    } finally {
      setDetailLoading(false);
    }
  };

  // ==========================================
  // 📸 IMAGE PICKER LAUNCHER
  // ==========================================
  const handleSelectImage = () => {
    const options = {
      mediaType: 'photo',
      quality: 1,
    };

    launchImageLibrary(options, (response) => {
      if (response.didCancel) {
        console.log('User cancelled image selection');
      } else if (response.errorMessage) {
        console.log('ImagePicker Error: ', response.errorMessage);
      } else if (response.assets && response.assets.length > 0) {
        const asset = response.assets[0];
        
        // Form object context dynamic mapping for FormData
        setThumbnailFile({
          uri: asset.uri,
          type: asset.type || 'image/jpeg',
          name: asset.fileName || `blog_thumb_${Date.now()}.jpg`,
        });
        setThumbnailPreview(asset.uri); // Local temporary system rendering path
      }
    });
  };

  // ==========================================
  // 🚀 POST/PUT API INTEGRATION (FormData Submit)
  // ==========================================
  const handleSubmitBlog = async () => {
    if (!blogTitle.trim() || !blogContent.trim()) {
      Alert.alert("Missing Fields", "Please fill all required fields.");
      return;
    }

    setSubmitLoading(true);

    try {
      // Form mapping multipart payload data pipeline setup
      const data = new FormData();
      data.append("title", blogTitle.trim());
      data.append("content", blogContent.trim());
      data.append("category", selectedBlogCategory);
      data.append("authorId", loggedInUserId);

      // Append raw binary object data context safely
      if (thumbnailFile) {
        data.append("thumbnail", thumbnailFile);
      }

      let url = `${BASE_URL}/api/v1/blogs/create`;
      let method = "POST";

      // Edit lifecycle mode condition handler checks
      if (selectedBlog) { 
        url = `${BASE_URL}/api/v1/blogs/update/${selectedBlog._id || selectedBlog.id}`;
        method = "PUT";
      }

      console.log(`Sending payload data context via ${method} method...`);

      const response = await fetch(url, {
        method: method,
        headers: {
          'Authorization': `Bearer ${token}`,
          'Accept': 'application/json',
          'Content-Type': 'multipart/form-data', // 👈 Boundary injection computed dynamically
        },
        body: data
      });

      const result = await response.json().catch(() => ({}));

      if (response.ok || result.success) {
        setSubmitLoading(false);
        setShowCreateModal(false);
        
        // Success feedback mapping context matching SweetAlert intent structure
        Alert.alert(
          selectedBlog ? "Content Updated" : "Content Created",
          "Your content has been captured and will be reviewed by the admin.",
          [{ text: "OK", onPress: () => fetchBlogs() }]
        );
      } else {
        setSubmitLoading(false);
        Alert.alert("Error", result.message || "Something went wrong structural validation.");
      }

    } catch (error) {
      console.error("Transmission Error Context pipelines:", error);
      setSubmitLoading(false);
      Alert.alert("Error", "Network request execution failure.");
    }
  };

  const stripHtml = (html) => {
    if (!html) return '';
    return html.replace(/<[^>]*>/g, '').trim();
  };

  const formatDate = (dateString) => {
    if (!dateString) return 'Recent';
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' });
  };

  const filteredBlogs = selectedCategory === 'All' 
    ? blogs 
    : blogs.filter(blog => blog.category === selectedCategory);

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor={COLORS.primaryGreen} />

      {/* --- HERO BANNER HEADER --- */}
      <View style={styles.greenHeader}>
        <TouchableOpacity style={styles.goBackBtn} onPress={() => navigation.goBack()}>
          <Ionicons name="arrow-back" size={24} color={COLORS.white} />
          <Text style={styles.goBackText}>Go Back</Text>
        </TouchableOpacity>

        <Text style={styles.mainTitle}>Blogs</Text>
        <Text style={styles.subHeaderDesc}>
          Discover expert advice, tips, and insights for your journey to better health
        </Text>

        <TouchableOpacity 
          style={styles.createBlogBtn} 
          activeOpacity={0.9}
          onPress={() => {
            setSelectedBlog(null);
            setBlogTitle('');
            setBlogContent('');
            setThumbnailFile(null);
            setThumbnailPreview('');
            setShowCreateModal(true);
          }}
        >
          <Text style={styles.createBlogText}>Create Blog</Text>
        </TouchableOpacity>
      </View>

      {/* --- HORIZONTAL FILTER NAVIGATION TAGS --- */}
      <View style={styles.categoryContainer}>
        <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.categoryScroll}>
          {categories.map((category) => {
            const isSelected = selectedCategory === category;
            return (
              <TouchableOpacity
                key={category}
                style={[styles.tagButton, isSelected ? styles.tagActiveButton : styles.tagInactiveButton]}
                onPress={() => setSelectedCategory(category)}
                activeOpacity={0.8}
              >
                <Text style={[styles.tagText, isSelected ? styles.tagActiveText : styles.tagInactiveText]}>
                  {category}
                </Text>
              </TouchableOpacity>
            );
          })}
        </ScrollView>
      </View>

      {/* --- APP FEED SCROLL LIST --- */}
      {loading ? (
        <View style={styles.centerSpinner}>
          <ActivityIndicator size="large" color={COLORS.primaryGreen} />
          <Text style={styles.spinnerText}>Loading blogs...</Text>
        </View>
      ) : (
        <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.cardsScroll}>
          {filteredBlogs.length === 0 ? (
            <View style={styles.emptyStateCard}>
              <Text style={{ fontSize: 50, marginBottom: 10 }}>📚</Text>
              <Text style={styles.emptyTitle}>No Blogs Found</Text>
            </View>
          ) : (
            filteredBlogs.map((blog) => {
              const canEdit = blog.author?._id === loggedInUserId || blog.author === loggedInUserId;
              const imageSource = blog.thumbnail ? { uri: blog.thumbnail } : { uri: categoryImages[blog.category] || categoryImages['Child Health'] };

              return (
                <View key={blog._id || blog.id} style={styles.card}>
                  <View style={styles.imageContainer}>
                    <Image source={imageSource} style={styles.cardImage} />
                    <View style={styles.floatingTag}>
                      <Text style={styles.floatingTagText}>{blog.category}</Text>
                    </View>
                    {blog.adminnote && (
                      <View style={styles.adminNoteBox}>
                        <Text style={styles.adminNoteLabel}>Admin Note</Text>
                        <Text style={styles.adminNoteText}>{blog.adminnote}</Text>
                      </View>
                    )}
                  </View>

                  <View style={styles.cardContent}>
                    <Text style={styles.cardTitle}>{blog.title}</Text>
                    <Text style={styles.cardDesc} numberOfLines={3}>{stripHtml(blog.content)}</Text>
                    
                    <View style={styles.metaRow}>
                      <View style={styles.metaItem}>
                        <Feather name="calendar" size={14} color={COLORS.textGrey} style={styles.metaIcon} />
                        <Text style={styles.metaText}>{formatDate(blog.createdAt)}</Text>
                      </View>
                      <View style={styles.metaItem}>
                        <Feather name="eye" size={14} color={COLORS.textGrey} style={styles.metaIcon} />
                        <Text style={styles.metaText}>{blog.views || 0} views</Text>
                      </View>
                    </View>

                    <Text style={styles.authorText}>Created By <Text style={{ fontWeight: 'bold' }}>{blog.authorname || 'Author'}</Text></Text>

                    <TouchableOpacity style={styles.readMoreBtn} activeOpacity={0.8} onPress={() => fetchBlogDetails(blog.slug)}>
                      <Text style={styles.readMoreText}>Read More</Text>
                    </TouchableOpacity>

                    {canEdit && (
                      <TouchableOpacity 
                        style={styles.editBtn} 
                        activeOpacity={0.8}
                        onPress={() => {
                          setSelectedBlog(blog);
                          setBlogTitle(blog.title);
                          setBlogContent(stripHtml(blog.content));
                          setSelectedBlogCategory(blog.category || 'Pregnancy');
                          setThumbnailFile(null);
                          setThumbnailPreview(blog.thumbnail || '');
                          setShowCreateModal(true);
                        }}
                      >
                        <Text style={styles.editText}>Edit</Text>
                      </TouchableOpacity>
                    )}

                    <TouchableOpacity style={styles.shareBtn} activeOpacity={0.7}>
                      <Text style={styles.shareText}>Share</Text>
                    </TouchableOpacity>
                  </View>
                </View>
              );
            })
          )}
        </ScrollView>
      )}

      {/* ==========================================
          📖 MODAL: FULL BLOG DETAIL SCREEN VIEW
          ========================================== */}
      <Modal animationType="fade" transparent={false} visible={showDetailModal} onRequestClose={() => setShowDetailModal(false)}>
        <SafeAreaView style={styles.detailContainer}>
          <View style={styles.detailHeader}>
            <TouchableOpacity style={styles.detailBackBtn} onPress={() => { setShowDetailModal(false); }}>
              <Ionicons name="arrow-back" size={26} color={COLORS.darkGreenText} />
              <Text style={styles.detailBackText}>Back to Feed</Text>
            </TouchableOpacity>
            <View style={styles.detailHeaderBadge}>
              <Text style={styles.detailBadgeText}>{selectedBlog?.category}</Text>
            </View>
          </View>

          {detailLoading ? (
            <View style={styles.detailCenterSpinner}>
              <ActivityIndicator size="large" color={COLORS.primaryGreen} />
            </View>
          ) : (
            <ScrollView showsVerticalScrollIndicator={false}>
              <Image source={selectedBlog?.thumbnail ? { uri: selectedBlog.thumbnail } : { uri: categoryImages[selectedBlog?.category] || categoryImages['Child Health'] }} style={styles.detailCoverImage} />
              <View style={styles.detailBodyContent}>
                <Text style={styles.detailMainTitle}>{selectedBlog?.title}</Text>
                <View style={styles.detailMetaContainer}>
                  <Text style={styles.detailMetaText}>By {selectedBlog?.authorname || 'Expert Team'}  •  {formatDate(selectedBlog?.createdAt)}  •  {selectedBlog?.views || 0} Views</Text>
                </View>
                {selectedBlog?.adminnote && (
                  <View style={styles.detailAdminNoteContainer}>
                    <Text style={styles.detailAdminNoteTitle}>⚠️ Official Admin Remark:</Text>
                    <Text style={styles.detailAdminNoteDesc}>{selectedBlog.adminnote}</Text>
                  </View>
                )}
                <Text style={styles.detailBodyText}>{stripHtml(selectedBlog?.content)}</Text>
              </View>
            </ScrollView>
          )}
        </SafeAreaView>
      </Modal>

      {/* ==========================================
          📝 MODAL: CREATE / EDIT NEW BLOG FORM
          ========================================== */}
      <Modal animationType="slide" transparent={true} visible={showCreateModal} onRequestClose={() => !submitLoading && setShowCreateModal(false)}>
        <View style={styles.modalOverlay}>
          <View style={styles.modalContainer}>
            <View style={styles.modalHeader}>
              <Text style={styles.modalHeaderText}>{selectedBlog ? 'Edit Blog' : 'Create New Blog'}</Text>
              <TouchableOpacity onPress={() => !submitLoading && setShowCreateModal(false)} activeOpacity={0.7}>
                <Ionicons name="close" size={28} color={COLORS.white} />
              </TouchableOpacity>
            </View>

            <ScrollView style={styles.modalBody} contentContainerStyle={styles.modalBodyContent} keyboardShouldPersistTaps="handled">
              <Text style={styles.modalLabel}>Blog Title *</Text>
              <TextInput style={styles.modalTextInput} placeholder="Enter blog title..." placeholderTextColor="rgba(255,255,255,0.6)" value={blogTitle} onChangeText={setBlogTitle} editable={!submitLoading} />

              <Text style={styles.modalLabel}>Category *</Text>
              <TouchableOpacity style={styles.dropdownTrigger} activeOpacity={0.8} onPress={() => !submitLoading && setShowCategoryDropdown(!showCategoryDropdown)}>
                <Text style={styles.dropdownTriggerText}>{selectedBlogCategory}</Text>
                <Ionicons name={showCategoryDropdown ? "chevron-up" : "chevron-down"} size={20} color={COLORS.white} />
              </TouchableOpacity>

              {showCategoryDropdown && (
                <View style={styles.modalDropdownList}>
                  {modalCategories.map((mCat, idx) => (
                    <TouchableOpacity key={idx} style={styles.modalDropdownItem} onPress={() => { setSelectedBlogCategory(mCat); setShowCategoryDropdown(false); }}>
                      <Text style={styles.modalDropdownItemText}>{mCat}</Text>
                    </TouchableOpacity>
                  ))}
                </View>
              )}

              <Text style={styles.modalLabel}>Content *</Text>
              <View style={styles.editorBorderContainer}>
                <View style={styles.editorToolbar}>
                  <EditorStyleBtn label="B" /><EditorStyleBtn label="I" /><EditorStyleBtn label="U" />
                  <EditorStyleBtn label="H1" /><EditorStyleBtn label="H2" /><EditorStyleBtn label="P" />
                </View>
                <TextInput style={styles.editorTextArea} multiline={true} numberOfLines={8} textAlignVertical="top" placeholder="Start writing here..." placeholderTextColor="rgba(255,255,255,0.5)" value={blogContent} onChangeText={setBlogContent} editable={!submitLoading} />
              </View>

              {/* 📸 IMAGE SELECTION FIELD BLOCK */}
              <Text style={styles.modalLabel}>Thumbnail Image</Text>
              <View style={styles.filePickerBorderContainer}>
                <TouchableOpacity style={styles.chooseFileBtn} activeOpacity={0.8} onPress={handleSelectImage} disabled={submitLoading}>
                  <Text style={styles.chooseFileBtnText}>Choose file</Text>
                </TouchableOpacity>
                <Text style={styles.fileNameText} numberOfLines={1}>
                  {thumbnailFile ? thumbnailFile.name : selectedBlog?.thumbnail ? "Current Thumbnail Active" : "No file chosen"}
                </Text>
              </View>

              {thumbnailPreview ? (
                <Image source={{ uri: thumbnailPreview }} style={styles.modalImagePreview} />
              ) : null}

              {/* ACTION BUTTONS BUTTONS BLOCK */}
              <View style={styles.modalActionRow}>
                <TouchableOpacity style={styles.cancelActionBtn} activeOpacity={0.8} onPress={() => setShowCreateModal(false)} disabled={submitLoading}>
                  <Text style={styles.cancelActionText}>Cancel</Text>
                </TouchableOpacity>

                <TouchableOpacity style={styles.submitActionBtn} activeOpacity={0.8} onPress={handleSubmitBlog} disabled={submitLoading}>
                  {submitLoading ? (
                    <ActivityIndicator color={COLORS.white} size="small" />
                  ) : (
                    <Text style={styles.submitActionText}>{selectedBlog ? 'Save Changes' : 'Create Blog'}</Text>
                  )}
                </TouchableOpacity>
              </View>
            </ScrollView>
          </View>
        </View>
      </Modal>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: COLORS.lightGreenBg },
  greenHeader: { backgroundColor: COLORS.primaryGreen, paddingHorizontal: 25, paddingTop: 20, paddingBottom: 35, alignItems: 'center' },
  goBackBtn: { flexDirection: 'row', alignItems: 'center', alignSelf: 'flex-start', marginBottom: 20 },
  goBackText: { color: COLORS.white, fontSize: 18, fontWeight: '500', marginLeft: 8 },
  mainTitle: { fontSize: 44, fontWeight: 'bold', color: COLORS.white, marginBottom: 12 },
  subHeaderDesc: { color: COLORS.white, fontSize: 16, textAlign: 'center', lineHeight: 24, paddingHorizontal: 15, opacity: 0.9, marginBottom: 25 },
  createBlogBtn: { backgroundColor: COLORS.white, paddingVertical: 12, paddingHorizontal: 25, borderRadius: 6, elevation: 2 },
  createBlogText: { color: COLORS.darkGreenText, fontSize: 18, fontWeight: 'bold' },
  categoryContainer: { paddingVertical: 15, backgroundColor: COLORS.lightGreenBg },
  categoryScroll: { paddingHorizontal: 15, flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'center' },
  tagButton: { paddingVertical: 10, paddingHorizontal: 22, borderRadius: 25, margin: 5, borderWidth: 1 },
  tagActiveButton: { backgroundColor: COLORS.darkGreenText, borderColor: COLORS.darkGreenText },
  tagInactiveButton: { backgroundColor: COLORS.tagBg, borderColor: COLORS.tagBorder },
  tagText: { fontSize: 16, fontWeight: '500' },
  tagActiveText: { color: COLORS.white },
  tagInactiveText: { color: '#2C3E50' },
  centerSpinner: { flex: 1, justifyContent: 'center', alignItems: 'center', minHeight: 300 },
  spinnerText: { marginTop: 10, color: COLORS.textGrey, fontSize: 16 },
  cardsScroll: { paddingHorizontal: 15, paddingBottom: 30 },
  card: { backgroundColor: COLORS.white, borderRadius: 20, overflow: 'hidden', marginBottom: 25, borderWidth: 1, borderColor: COLORS.borderGrey, elevation: 3 },
  imageContainer: { width: '100%', height: 220, position: 'relative' },
  cardImage: { width: '100%', height: '100%', resizeMode: 'cover' },
  floatingTag: { position: 'absolute', top: 15, right: 15, backgroundColor: COLORS.white, paddingVertical: 6, paddingHorizontal: 16, borderRadius: 20 },
  floatingTagText: { color: COLORS.primaryGreen, fontWeight: 'bold', fontSize: 14 },
  adminNoteBox: { position: 'absolute', top: 12, left: 12, backgroundColor: COLORS.adminNoteBg, padding: 10, borderRadius: 8, maxWidth: '65%', zIndex: 10 },
  adminNoteLabel: { color: COLORS.white, fontSize: 11, opacity: 0.7, marginBottom: 2 },
  adminNoteText: { color: COLORS.white, fontSize: 13, fontWeight: '500' },
  cardContent: { padding: 20 },
  cardTitle: { fontSize: 26, fontWeight: 'bold', color: COLORS.primaryGreen, marginBottom: 12 },
  cardDesc: { fontSize: 15, color: COLORS.textGrey, lineHeight: 22, marginBottom: 15 },
  metaRow: { flexDirection: 'row', alignItems: 'center', marginBottom: 10 },
  metaItem: { flexDirection: 'row', alignItems: 'center', marginRight: 20 },
  metaIcon: { marginRight: 6 },
  metaText: { fontSize: 13, color: COLORS.textGrey },
  authorText: { fontSize: 15, color: COLORS.primaryGreen, marginBottom: 20 },
  readMoreBtn: { backgroundColor: COLORS.primaryGreen, paddingVertical: 14, borderRadius: 10, alignItems: 'center', marginBottom: 10 },
  readMoreText: { color: COLORS.white, fontSize: 16, fontWeight: 'bold' },
  editBtn: { backgroundColor: COLORS.editRed, paddingVertical: 14, borderRadius: 10, alignItems: 'center', marginBottom: 10 },
  editText: { color: COLORS.white, fontSize: 16, fontWeight: 'bold' },
  shareBtn: { backgroundColor: COLORS.white, paddingVertical: 14, borderRadius: 10, alignItems: 'center', borderWidth: 1, borderColor: COLORS.primaryGreen },
  shareText: { color: COLORS.primaryGreen, fontSize: 16, fontWeight: 'bold' },
  emptyStateCard: { backgroundColor: COLORS.white, borderRadius: 20, padding: 40, alignItems: 'center', marginTop: 35 },
  emptyTitle: { fontSize: 22, fontWeight: 'bold', color: COLORS.textDark },
  modalOverlay: { flex: 1, backgroundColor: 'rgba(0,0,0,0.5)', justifyContent: 'center', alignItems: 'center', paddingVertical: 20 },
  modalContainer: { width: width * 0.92, height: height * 0.88, backgroundColor: COLORS.modalBodyBg, borderRadius: 24, overflow: 'hidden' },
  modalHeader: { paddingHorizontal: 22, paddingVertical: 20, borderBottomWidth: 1, borderBottomColor: 'rgba(255,255,255,0.15)', flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  modalHeaderText: { fontSize: 26, fontWeight: 'bold', color: COLORS.white },
  modalBody: { flex: 1 },
  modalBodyContent: { paddingHorizontal: 22, paddingVertical: 20, paddingBottom: 40 },
  modalLabel: { fontSize: 18, fontWeight: 'bold', color: COLORS.white, marginBottom: 10, marginTop: 12 },
  modalTextInput: { width: '100%', borderWidth: 1.5, borderColor: COLORS.white, borderRadius: 16, paddingHorizontal: 16, paddingVertical: 14, fontSize: 16, color: COLORS.white, marginBottom: 10 },
  dropdownTrigger: { width: '100%', borderWidth: 1.5, borderColor: COLORS.white, borderRadius: 16, paddingHorizontal: 16, paddingVertical: 15, flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 10 },
  dropdownTriggerText: { fontSize: 16, color: COLORS.white, fontWeight: '500' },
  modalDropdownList: { backgroundColor: 'rgba(255,255,255,0.95)', borderRadius: 12, marginTop: -5, marginBottom: 15, overflow: 'hidden' },
  modalDropdownItem: { paddingVertical: 14, paddingHorizontal: 16, borderBottomWidth: 0.5, borderBottomColor: '#E0EAE5' },
  modalDropdownItemText: { color: '#333333', fontSize: 16, fontWeight: '500' },
  editorBorderContainer: { width: '100%', borderWidth: 1.5, borderColor: COLORS.white, borderRadius: 16, overflow: 'hidden', marginBottom: 15 },
  editorToolbar: { flexDirection: 'row', flexWrap: 'wrap', padding: 10, borderBottomWidth: 1, borderBottomColor: 'rgba(255,255,255,0.2)', backgroundColor: 'rgba(0,0,0,0.05)' },
  editorTextBtn: { borderWidth: 1, borderColor: COLORS.white, borderRadius: 6, paddingVertical: 6, paddingHorizontal: 10, margin: 4 },
  editorTextLabel: { color: COLORS.white, fontSize: 13, fontWeight: 'bold' },
  editorTextArea: { width: '100%', minHeight: 140, padding: 15, fontSize: 16, color: COLORS.white },
  
  // 📸 File Upload Specific CSS Contexts
  filePickerBorderContainer: { width: '100%', borderWidth: 1.5, borderColor: COLORS.white, borderRadius: 16, padding: 12, flexDirection: 'row', alignItems: 'center', marginBottom: 15 },
  chooseFileBtn: { backgroundColor: '#ECEFF1', paddingVertical: 8, paddingHorizontal: 14, borderRadius: 6, marginRight: 12 },
  chooseFileBtnText: { color: '#333333', fontSize: 14, fontWeight: '500' },
  fileNameText: { color: 'rgba(255,255,255,0.8)', fontSize: 15, flex: 1 },
  modalImagePreview: { width: '100%', height: 160, borderRadius: 12, resizeMode: 'cover', marginBottom: 20, borderWidth: 1, borderColor: 'rgba(255,255,255,0.3)' },

  modalActionRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginTop: 10 },
  cancelActionBtn: { width: '47%', borderWidth: 2, borderColor: COLORS.white, paddingVertical: 15, borderRadius: 16, alignItems: 'center' },
  cancelActionText: { color: COLORS.white, fontSize: 18, fontWeight: 'bold' },
  submitActionBtn: { width: '47%', backgroundColor: '#006611', paddingVertical: 16, borderRadius: 16, alignItems: 'center', justifyContent: 'center' },
  submitActionText: { color: COLORS.white, fontSize: 18, fontWeight: 'bold' },
  detailContainer: { flex: 1, backgroundColor: COLORS.detailViewBg },
  detailHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingHorizontal: 16, paddingVertical: 14, borderBottomWidth: 1, borderBottomColor: COLORS.borderGrey },
  detailBackBtn: { flexDirection: 'row', alignItems: 'center' },
  detailBackText: { color: COLORS.darkGreenText, fontSize: 16, fontWeight: '600', marginLeft: 6 },
  detailHeaderBadge: { backgroundColor: COLORS.lightGreenBg, paddingVertical: 6, paddingHorizontal: 14, borderRadius: 20 },
  detailBadgeText: { color: COLORS.primaryGreen, fontWeight: 'bold', fontSize: 13 },
  detailCenterSpinner: { flex: 1, justifyContent: 'center', alignItems: 'center', height: height * 0.7 },
  detailCoverImage: { width: '100%', height: 260, resizeMode: 'cover' },
  detailBodyContent: { padding: 20 },
  detailMainTitle: { fontSize: 28, fontWeight: 'bold', color: COLORS.textDark, marginBottom: 15, lineHeight: 36 },
  detailMetaContainer: { paddingBottom: 15, borderBottomWidth: 1, borderBottomColor: COLORS.borderGrey, marginBottom: 20 },
  detailMetaText: { color: COLORS.textGrey, fontSize: 13, fontWeight: '500' },
  detailAdminNoteContainer: { backgroundColor: '#FFF5F5', borderWidth: 1, borderColor: '#FEB2B2', borderRadius: 12, padding: 15, marginBottom: 20 },
  detailAdminNoteTitle: { color: '#C53030', fontWeight: 'bold', fontSize: 14, marginBottom: 4 },
  detailAdminNoteDesc: { color: '#9B2C2C', fontSize: 14, lineHeight: 20 },
  detailBodyText: { fontSize: 16, color: COLORS.textDark, lineHeight: 26, textAlign: 'justify', paddingBottom: 40 }
});

export default BlogsScreen;
// screens/NewsFeedScreen.js
import React, { useState } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  Image,
  Alert,
  FlatList,
  StatusBar,
  ScrollView,
  Dimensions
} from "react-native";
import { LinearGradient } from "expo-linear-gradient";
import { Ionicons } from "@expo/vector-icons";
import * as ImagePicker from "expo-image-picker";
import PostList from "../components/PostList";

const { width: screenWidth } = Dimensions.get('window');

// Local Images
const Pic = require("../assets/Pic.jpeg");
const Pic1 = require("../assets/Pic1.jpeg");
const Pic2 = require("../assets/Pic2.jpeg");
const Pic4 = require("../assets/Pic4.jpeg");
const Pic5 = require("../assets/Pic5.jpeg");
const Pic6 = require("../assets/Pic6.jpeg");

export default function NewsFeedScreen({ currentUser }) {
  const [search, setSearch] = useState("");
  const [postText, setPostText] = useState("");
  const [selectedImage, setSelectedImage] = useState(null);
  const [activeTab, setActiveTab] = useState("forYou");

  const [posts, setPosts] = useState([
    {
      id: "1",
      user: "Jonathan",
      avatar: Pic,
      content: "Beautiful sunset at the beach! 🌅 The colors today were absolutely amazing. What's your favorite time of day?",
      image: Pic4,
      timestamp: Date.now() - 1000 * 60 * 60 * 2,
      likes: 24,
      comments: 5
    },
    {
      id: "2",
      user: "Smith",
      avatar: Pic1,
      content: "Working on some exciting new projects! 💻 Coding late into the night but loving every moment of it.",
      image: Pic5,
      timestamp: Date.now() - 1000 * 60 * 60 * 5,
      likes: 42,
      comments: 12
    },
    {
      id: "3",
      user: "Ryan",
      avatar: Pic2,
      content: "Weekend vibes! 🎉 Time to relax and enjoy some quality time with friends and family.",
      image: Pic6,
      timestamp: Date.now() - 1000 * 60 * 60 * 24,
      likes: 18,
      comments: 3
    },
  ]);

  const pickImage = async () => {
    const permission = await ImagePicker.requestMediaLibraryPermissionsAsync();
    if (!permission.granted) {
      Alert.alert("Permission required", "Please allow access to gallery.");
      return;
    }

    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
      quality: 0.8,
    });

    if (!result.canceled) {
      setSelectedImage(result.assets[0].uri);
    }
  };

  const handlePost = () => {
    if (!postText.trim() && !selectedImage) return;

    const newPost = {
      id: Date.now().toString(),
      user: currentUser?.username || "User",
      avatar: currentUser?.avatar || Pic,
      content: postText.trim(),
      image: selectedImage ? { uri: selectedImage } : null,
      timestamp: Date.now(),
      likes: 0,
      comments: 0
    };

    setPosts([newPost, ...posts]);
    setPostText("");
    setSelectedImage(null);
    Alert.alert("Success", "Post published!");
  };

  const filteredPosts = posts.filter(
    (p) =>
      p.user.toLowerCase().includes(search.toLowerCase()) ||
      p.content.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <View style={styles.container}>
      <StatusBar barStyle="dark-content" />
      
      {/* Header */}
      <LinearGradient colors={['#667eea', '#764ba2']} style={styles.header}>
        <View style={styles.headerContent}>
          <View>
            <Text style={styles.headerTitle}>NewsFeed</Text>
            <Text style={styles.headerSubtitle}>Discover amazing content</Text>
          </View>
          <TouchableOpacity style={styles.notificationButton}>
            <Ionicons name="notifications-outline" size={24} color="#fff" />
          </TouchableOpacity>
        </View>
      </LinearGradient>

      {/* Search Bar */}
      <View style={styles.searchContainer}>
        <Ionicons name="search" size={20} color="#666" style={styles.searchIcon} />
        <TextInput
          style={styles.searchInput}
          placeholder="Search posts..."
          placeholderTextColor="#999"
          value={search}
          onChangeText={setSearch}
        />
      </View>

      {/* Tabs */}
      <View style={styles.tabsContainer}>
        <TouchableOpacity 
          style={[styles.tab, activeTab === "forYou" && styles.activeTab]}
          onPress={() => setActiveTab("forYou")}
        >
          <Text style={[styles.tabText, activeTab === "forYou" && styles.activeTabText]}>
            For You
          </Text>
        </TouchableOpacity>
        <TouchableOpacity 
          style={[styles.tab, activeTab === "following" && styles.activeTab]}
          onPress={() => setActiveTab("following")}
        >
          <Text style={[styles.tabText, activeTab === "following" && styles.activeTabText]}>
            Following
          </Text>
        </TouchableOpacity>
        <TouchableOpacity 
          style={[styles.tab, activeTab === "trending" && styles.activeTab]}
          onPress={() => setActiveTab("trending")}>
          <Text style={[styles.tabText, activeTab === "trending" && styles.activeTabText]}>
            Trending
          </Text>
        </TouchableOpacity>
      </View>

      {/* Create Post */}
      <View style={styles.createPostCard}>
        <View style={styles.postHeader}>
          <Image 
            source={currentUser?.avatar || Pic} 
            style={styles.userAvatar} 
            defaultSource={Pic}
          />
          <TextInput
            style={styles.postInput}
            placeholder="What's on your mind?"
            placeholderTextColor="#999"
            value={postText}
            onChangeText={setPostText}
            multiline
            maxLength={500}
          />
        </View>

        {selectedImage && (
          <View style={styles.previewContainer}>
            <Image source={{ uri: selectedImage }} style={styles.previewImage} />
            <TouchableOpacity
              style={styles.removeImageButton}
              onPress={() => setSelectedImage(null)}
            >
              <Ionicons name="close-circle" size={24} color="#FF6B6B" />
            </TouchableOpacity>
          </View>
        )}

        <View style={styles.postActions}>
          <TouchableOpacity style={styles.actionButton} onPress={pickImage}>
            <Ionicons name="image-outline" size={20} color="#667eea" />
            <Text style={styles.actionText}>Photo</Text>
          </TouchableOpacity>
          
          <TouchableOpacity style={styles.actionButton}>
            <Ionicons name="videocam-outline" size={20} color="#FF6B6B" />
            <Text style={styles.actionText}>Video</Text>
          </TouchableOpacity>
          
          <TouchableOpacity style={styles.actionButton}>
            <Ionicons name="location-outline" size={20} color="#4CAF50" />
            <Text style={styles.actionText}>Location</Text>
          </TouchableOpacity>

          <TouchableOpacity
            onPress={handlePost}
            style={[styles.postButton, (!postText.trim() && !selectedImage) && styles.postButtonDisabled]}
            disabled={!postText.trim() && !selectedImage}
          >
            <LinearGradient
              colors={['#667eea', '#764ba2']}
              style={styles.postButtonGradient}
            >
              <Text style={styles.postButtonText}>Post</Text>
            </LinearGradient>
          </TouchableOpacity>
        </View>
      </View>

      {/* Posts List */}
      <View style={styles.postsContainer}>
        <PostList posts={filteredPosts} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f8f9fa',
  },
  header: {
    paddingTop: 50,
    paddingBottom: 20,
    paddingHorizontal: 20,
  },
  headerContent: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  headerTitle: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#fff',
  },
  headerSubtitle: {
    fontSize: 14,
    color: 'rgba(255,255,255,0.8)',
    marginTop: 4,
  },
  notificationButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: 'rgba(255,255,255,0.2)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  searchContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#fff',
    marginHorizontal: 20,
    marginTop: -15,
    borderRadius: 15,
    paddingHorizontal: 15,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 3,
  },
  searchIcon: {
    marginRight: 10,
  },
  searchInput: {
    flex: 1,
    paddingVertical: 15,
    fontSize: 16,
    color: '#333',
  },
  tabsContainer: {
    flexDirection: 'row',
    paddingHorizontal: 20,
    marginTop: 20,
    marginBottom: 10,
  },
  tab: {
    flex: 1,
    paddingVertical: 12,
    alignItems: 'center',
    borderBottomWidth: 2,
    borderBottomColor: 'transparent',
  },
  activeTab: {
    borderBottomColor: '#667eea',
  },
  tabText: {
    fontSize: 14,
    fontWeight: '600',
    color: '#666',
  },
  activeTabText: {
    color: '#667eea',
  },
  createPostCard: {
    backgroundColor: '#fff',
    marginHorizontal: 20,
    marginBottom: 15,
    borderRadius: 20,
    padding: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 12,
    elevation: 5,
  },
  postHeader: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    marginBottom: 15,
  },
  userAvatar: {
    width: 45,
    height: 45,
    borderRadius: 22.5,
    marginRight: 12,
  },
  postInput: {
    flex: 1,
    fontSize: 16,
    color: '#333',
    paddingVertical: 8,
    minHeight: 40,
    maxHeight: 100,
  },
  previewContainer: {
    marginBottom: 15,
    position: 'relative',
  },
  previewImage: {
    width: '100%',
    height: 200,
    borderRadius: 15,
  },
  removeImageButton: {
    position: 'absolute',
    top: 10,
    right: 10,
    backgroundColor: '#fff',
    borderRadius: 12,
  },
  postActions: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  actionButton: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 10,
    backgroundColor: '#f8f9fa',
  },
  actionText: {
    marginLeft: 6,
    fontSize: 14,
    color: '#666',
    fontWeight: '500',
  },
  postButton: {
    borderRadius: 12,
    overflow: 'hidden',
  },
  postButtonDisabled: {
    opacity: 0.5,
  },
  postButtonGradient: {
    paddingHorizontal: 20,
    paddingVertical: 10,
  },
  postButtonText: {
    color: '#fff',
    fontSize: 14,
    fontWeight: 'bold',
  },
  postsContainer: {
    flex: 1,
  },
});

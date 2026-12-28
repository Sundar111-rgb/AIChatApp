
import React, { useState, useRef } from "react";

import {
    View,
    Text,
    FlatList,
    KeyboardAvoidingView,
    Platform,
    StyleSheet,
    StatusBar,
    ActivityIndicator
} from "react-native";
import { sendChatMessage } from "../services/chatApi";
import ChatBubble from "../components/ChatBubble";
import ChatInput from "../components/ChatInput";

interface Message {
    id: string;
    role: "user" | "assistant";
    content: string;
}

const ChatScreen = () => {

    const [messages, setMessages] = useState<Message[]>([
        {
            id: "1",
            role: "assistant",
            content: "Hello! 👋 I'm your AI assistant. How can I help you today?"
        }
    ]);

    const [input, setInput] = useState("");
    const [loading, setLoading] = useState(false);

    const flatListRef = useRef<FlatList<Message>>(null);

   
const handleSend = async () => {

    const text = input.trim();

    if (!text || loading) return;

    const newMessage: Message = {
        id: Date.now().toString(),
        role: "user",
        content: text
    };

    // Display user message immediately
    setMessages(previous => [
        ...previous,
        newMessage
    ]);

    setInput("");
    setLoading(true);

    try {

        // Call Node.js backend
        const aiResponse = await sendChatMessage(text);

        // Display AI response
        const assistantMessage: Message = {
            id: `${Date.now()}-ai`,
            role: "assistant",
            content: aiResponse
        };

        setMessages(previous => [
            ...previous,
            assistantMessage
        ]);

    } catch (error) {

        const errorMessage: Message = {
            id: `${Date.now()}-error`,
            role: "assistant",
            content: "Sorry, something went wrong. Please try again."
        };

        setMessages(previous => [
            ...previous,
            errorMessage
        ]);

    } finally {

        setLoading(false);

    }
};


    return (
        <KeyboardAvoidingView
            style={styles.container}
            behavior={Platform.OS === "ios" ? "padding" : undefined}
            keyboardVerticalOffset={Platform.OS === "ios" ? 0 : 0}
        >

            <StatusBar
                //backgroundColor="#171717"
                barStyle="light-content"
            />

            {/* Header */}

            <View style={styles.header}>
                <Text style={styles.logo}>✦</Text>

                <View style={styles.headerText}>
                    <Text style={styles.title}>AI Chat</Text>
                    <Text style={styles.subtitle}>
                        Your personal AI assistant
                    </Text>
                </View>

                <View style={styles.status}>
                    <View style={styles.statusDot} />
                    <Text style={styles.statusText}>Online</Text>
                </View>
            </View>

            {/* Messages */}

            <FlatList
                ref={flatListRef}
                data={messages}
                keyExtractor={item => item.id}
                renderItem={({ item }) => (
                    <ChatBubble
                        message={item.content}
                        role={item.role}
                    />
                )}
                contentContainerStyle={styles.messageList}
                keyboardShouldPersistTaps="handled"
                onContentSizeChange={() =>
                    flatListRef.current?.scrollToEnd({
                        animated: true
                    })
                }
            />

            {/* Loading indicator */}

            {loading && (
                <View style={styles.loading}>
                    <ActivityIndicator color="#10A37F" />
                    <Text style={styles.loadingText}>
                        AI is thinking...
                    </Text>
                </View>
            )}

            {/* Input */}

            <ChatInput
                value={input}
                onChangeText={setInput}
                onSend={handleSend}
                loading={loading}
            />

            <Text style={styles.footer}>
                AI can make mistakes. Verify important information.
            </Text>

        </KeyboardAvoidingView>
    );
};

const styles = StyleSheet.create({

    container: {
        flex: 1,
        backgroundColor: "#171717"
    },

    header: {
        height: 70,
        flexDirection: "row",
        alignItems: "center",
        paddingHorizontal: 18,
        borderBottomWidth: 1,
        borderBottomColor: "#333333"
    },

    logo: {
        fontSize: 30,
        color: "#10A37F",
        marginRight: 12
    },

    headerText: {
        flex: 1
    },

    title: {
        color: "#FFFFFF",
        fontSize: 18,
        fontWeight: "bold"
    },

    subtitle: {
        color: "#999999",
        fontSize: 11,
        marginTop: 3
    },

    status: {
        flexDirection: "row",
        alignItems: "center"
    },

    statusDot: {
        width: 7,
        height: 7,
        borderRadius: 5,
        backgroundColor: "#10A37F",
        marginRight: 5
    },

    statusText: {
        color: "#AAAAAA",
        fontSize: 11
    },

    messageList: {
        paddingTop: 15,
        paddingBottom: 15,
        flexGrow: 1
    },

    loading: {
        flexDirection: "row",
        alignItems: "center",
        paddingHorizontal: 20,
        paddingVertical: 10
    },

    loadingText: {
        color: "#AAAAAA",
        marginLeft: 10,
        fontSize: 13
    },

    footer: {
        color: "#777777",
        fontSize: 10,
        textAlign: "center",
        paddingBottom: 8
    }

});

export default ChatScreen;

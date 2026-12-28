
import React from "react";
import {
    View,
    Text,
    StyleSheet
} from "react-native";

interface ChatBubbleProps {
    message: string;
    role: "user" | "assistant";
}

const ChatBubble: React.FC<ChatBubbleProps> = ({
    message,
    role
}) => {
    const isUser = role === "user";

    return (
        <View
            style={[
                styles.container,
                isUser ? styles.userContainer : styles.aiContainer
            ]}
        >
            {!isUser && (
                <Text style={styles.avatar}>✦</Text>
            )}

            <View
                style={[
                    styles.bubble,
                    isUser ? styles.userBubble : styles.aiBubble
                ]}
            >
                <Text
                    style={[
                        styles.message,
                        isUser ? styles.userText : styles.aiText
                    ]}
                >
                    {message}
                </Text>
            </View>
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        flexDirection: "row",
        marginVertical: 10,
        paddingHorizontal: 16,
        alignItems: "flex-start"
    },

    userContainer: {
        justifyContent: "flex-end"
    },

    aiContainer: {
        justifyContent: "flex-start"
    },

    avatar: {
        fontSize: 22,
        color: "#10A37F",
        marginRight: 10,
        marginTop: 5
    },

    bubble: {
        maxWidth: "85%",
        padding: 13,
        borderRadius: 16
    },

    userBubble: {
        backgroundColor: "#2563EB",
        borderBottomRightRadius: 4
    },

    aiBubble: {
        backgroundColor: "#202123",
        borderBottomLeftRadius: 4
    },

    message: {
        fontSize: 15,
        lineHeight: 23
    },

    userText: {
        color: "#FFFFFF"
    },

    aiText: {
        color: "#ECECF1"
    }
});

export default ChatBubble;


import React from "react";

import {
    View,
    TextInput,
    TouchableOpacity,
    StyleSheet
} from "react-native";

interface ChatInputProps {
    value: string;
    onChangeText: (text: string) => void;
    onSend: () => void;
    loading: boolean;
}

const ChatInput: React.FC<ChatInputProps> = ({
    value,
    onChangeText,
    onSend,
    loading
}) => {
    const canSend = value.trim().length > 0 && !loading;

    return (
        <View style={styles.container}>
            <TextInput
                style={styles.input}
                placeholder="Ask anything..."
                placeholderTextColor="#999999"
                value={value}
                onChangeText={onChangeText}
                multiline
                maxLength={4000}
                editable={!loading}
            />

            <TouchableOpacity
                style={[
                    styles.sendButton,
                    !canSend && styles.disabledButton
                ]}
                disabled={!canSend}
                onPress={onSend}
            >
                <Text style={styles.sendText}>↑</Text>
            </TouchableOpacity>
        </View>
    );
};

import { Text } from "react-native";

const styles = StyleSheet.create({
    container: {
        flexDirection: "row",
        alignItems: "flex-end",
        backgroundColor: "#2D2D30",
        borderRadius: 24,
        paddingHorizontal: 12,
        paddingVertical: 8,
        marginHorizontal: 12,
        marginBottom: 10,
        borderWidth: 1,
        borderColor: "#444444"
    },

    input: {
        flex: 1,
        color: "#FFFFFF",
        fontSize: 15,
        maxHeight: 120,
        paddingHorizontal: 8,
        paddingVertical: 8
    },

    sendButton: {
        backgroundColor: "#10A37F",
        width: 38,
        height: 38,
        borderRadius: 20,
        justifyContent: "center",
        alignItems: "center"
    },

    disabledButton: {
        backgroundColor: "#555555"
    },

    sendText: {
        color: "#FFFFFF",
        fontSize: 25,
        fontWeight: "bold"
    }
});

export default ChatInput;

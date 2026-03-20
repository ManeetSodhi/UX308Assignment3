import React, { useRef } from 'react';
import { StyleSheet, View, Text, TextInput, TouchableHighlight } from 'react-native';

export default function InputBar({ text, onChangeText, onSizeChange, onSendPressed }) {
    const inputRef = useRef(null);

    const handleSend = () => {
        // Prevent sending empty messages or multiple rapid taps
        if (text && text.trim().length > 0) {
            // 1. Call the parent function to add the message to the list
            onSendPressed();
            
            // 2. Immediately refocus the input field so the keyboard stays up
            // and the user can keep typing without clicking again.
            setTimeout(() => {
                inputRef.current?.focus();
            }, 1); 
        }
    };

    return (
        <View style={styles.inputBar}>
            <TextInput 
                style={styles.textBox}
                ref={inputRef}
                multiline={true}
                // blurOnSubmit={true} allows the "Enter" key to trigger onSubmitEditing
                blurOnSubmit={true} 
                onSubmitEditing={handleSend}
                onChangeText={onChangeText}
                onContentSizeChange={onSizeChange}
                value={text} 
                returnKeyType="send"
                enablesReturnKeyAutomatically={true}
                underlineColorAndroid="transparent"
            />
            <TouchableHighlight 
                style={styles.sendButton} 
                onPress={handleSend}
                underlayColor="#52b126"
            >
                <Text style={{ color: 'white', fontWeight: 'bold' }}>Send</Text>
            </TouchableHighlight>
        </View>
    );
}

const styles = StyleSheet.create({
    inputBar: {
        flexDirection: 'row',
        alignItems: 'flex-end',
        paddingHorizontal: 10,
        paddingVertical: 8,
        backgroundColor: '#f9f9f9',
        borderTopWidth: 1,
        borderTopColor: '#eee'
    },
    textBox: {
        borderRadius: 20,
        borderWidth: 1,
        borderColor: '#ddd',
        flex: 1,
        fontSize: 16,
        paddingHorizontal: 15,
        paddingTop: 8, 
        paddingBottom: 8,
        backgroundColor: 'white',
        maxHeight: 100,
        textAlignVertical: 'center'
    },
    sendButton: {
        justifyContent: 'center',
        alignItems: 'center',
        height: 40,
        marginLeft: 8,
        paddingHorizontal: 20,
        borderRadius: 20,
        backgroundColor: '#ff82a5'
    },
});

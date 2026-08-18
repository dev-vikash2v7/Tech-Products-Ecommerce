import {View, Text, TouchableOpacity, Modal, ScrollView} from 'react-native';
import React, {FC} from 'react';
import styles from './styles';
import {textScale} from '../../../styles/responsiveSize';
import colors from '../../../styles/colors';

interface RenderGuidelinesdProps {
  showPopup: boolean;
  setShowPopup: any;
}

const RenderGuidelines: FC<RenderGuidelinesdProps> = ({
  showPopup,
  setShowPopup,
}) => {
  return (
    <Modal
      animationType="slide"
      transparent={true}
      visible={showPopup}
      onRequestClose={() => setShowPopup(false)}
      onDismiss={() => setShowPopup(false)}>
      <View style={styles.modalOverlay}>
        <View style={styles.modalContainer}>
          <ScrollView style={styles.modalContent}>
            <Text style={styles.title}>TechOut Chat Guidelines</Text>

            {/* <Text style={styles.guidelineText}>
              To ensure a safe and positive experience for everyone, please adhere to the following rules:
            </Text> */}

            <View style={styles.guidelineContainer}>
              <Text style={styles.guidelineHeading}>
                1. Protect Your Personal Information:
              </Text>
              <Text style={styles.guidelineContent}>
                - Do not share personal contact details (phone numbers, email
                addresses, social media accounts, etc.) within the chat.{'\n'}-
                Staying within TechOut’s messaging system helps protect you and
                ensures that we can offer you full support and protection.
              </Text>
            </View>

            <View style={styles.guidelineContainer}>
              <Text style={styles.guidelineHeading}>
                2. Keep It Professional and Courteous:
              </Text>
              <Text style={styles.guidelineContent}>
                - Treat all users with respect.{'\n'}- Avoid using offensive
                language, making personal attacks, or engaging in discriminatory
                speech.{'\n'}- Keep conversations focused on the transaction.
                {'\n'}- Avoid discussing unrelated or controversial topics.
              </Text>
            </View>

            <View style={styles.guidelineContainer}>
              <Text style={styles.guidelineHeading}>
                {' '}
                3. No Spam or Advertising:
              </Text>
              <Text style={styles.guidelineContent}>
                - Refrain from sending unsolicited promotional messages, links,
                or content that can be considered spam.
              </Text>
            </View>

            <View style={styles.guidelineContainer}>
              <Text style={styles.guidelineHeading}> 4. Reporting Issues:</Text>
              <Text style={styles.guidelineContent}>
                - If you encounter any inappropriate behavior, please report it
                immediately to our support team. {'\n'}- We are committed to
                maintaining a safe and trustworthy platform.
              </Text>
            </View>

            <View style={styles.guidelineContainer}>
              <Text style={styles.guidelineHeading}>
                {' '}
                5. Consequences of Rule Violation:
              </Text>
              <Text style={styles.guidelineContent}>
                - Violation of these guidelines may result in a warning,
                suspension, or permanent ban from using the chat and/or TechOut
                platform.
              </Text>
            </View>

            <Text style={{color: colors.mainRed, fontSize: textScale(13)}}>
              By adhering to these guidelines, you help create a respectful and
              secure environment for all users on TechOut. We appreciate your
              cooperation and commitment to these standards.
            </Text>

            {/* <Text style={styles.thankYouText}>
            Happy chatting, and thank you for being a part of the TechOut
            community!
          </Text> */}

            <TouchableOpacity
              onPress={() => setShowPopup(false)}
              style={styles.closeButton}>
              <Text style={styles.closeButtonText}>Close</Text>
            </TouchableOpacity>
          </ScrollView>
        </View>
      </View>
    </Modal>
  );
};

export default RenderGuidelines;

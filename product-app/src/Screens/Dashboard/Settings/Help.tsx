import {
  View,
  Text,
  SafeAreaView,
  TouchableOpacity,
  Image,
  ScrollView,
  Linking,
} from 'react-native';
import React, {FC} from 'react';
import styles from './styles';
import {ButtonWithIcon, LineDivider, ProductCard} from '../../../Components';
import {constants, imagePath, strings} from '../../../constants';
import {verticalScale} from '../../../styles/responsiveSize';
import colors from '../../../styles/colors';
import {IconButton, List} from 'react-native-paper';
import {Provider as PaperProvider} from 'react-native-paper';

interface HelpProps {
  navigation: any;
}
const Help: FC<HelpProps> = ({navigation}) => {
  const [expanded, setExpanded] = React.useState(true);

  const handlePress = () => setExpanded(!expanded);

  const faqs = [
    {
      question: 'Why do I need to verify myself with an ID to use TechOut? ',
      answer: `Your security is our priority!

      At TechOut, your safety and the trust you place in us are of utmost importance. We’re committed to creating a secure and reliable environment for all our users. Verifying your identity helps us achieve this goal by safeguarding you from potential scams and ensuring a positive experience throughout your journey on our platform.
      
      Rest assured that we handle your personal information with the utmost care and in accordance with industry standards and regulations. Our verification process is designed to ensure your privacy at all times; for more information go to https://www.veriff.com/privacy-notice.`,
    },
    {
      question: 'Is TechOut safe?',
      answer:
        "Absolutely! Safety is our top priority at TechOut. We implement rigorous verification processes for all users to ensure a secure environment. Our commitment to safety extends to your transactions and personal information. You can buy and sell with confidence, knowing that we're dedicated to creating a trustworthy tech marketplace.",
    },
    {
      question: 'How should I pack my parcel?',
      answer:
        "Proper packaging is crucial to ensure the safe delivery of your tech items. We recommend using sturdy, protective packaging materials to safeguard your device during transit. Wrap your tech product securely, add sufficient cushioning, and seal the package well. If you're unsure, many shipping carriers provide guidelines for packaging fragile items.",
    },
    {
      question: 'How long do I have to make a claim?',
      answer:
        '​​In the event of an issue with your transaction, you should make a claim as soon as possible. We encourage users to report any problems promptly to allow for a swift resolution. Timely reporting helps us address concerns more effectively and ensures a fair process for both buyers and sellers.',
    },
    {
      question: 'When can I expect to be paid?',
      answer:
        'The payment process is designed to be efficient. Once a transaction is successfully completed, you can expect to receive payment within [insert your specific time frame here, e.g., 3-5 business days]. This duration allows for necessary verification and processing, ensuring a smooth and secure financial transaction.',
    },
    {
      question: 'What happens if the buyer does not accept the package?',
      answer:
        "In the rare instance that a buyer does not accept the package, please reach out to our support team immediately. We will guide you through the necessary steps to address the situation and explore potential solutions. Communication is key, and we're here to assist you throughout the process.",
    },
    {
      question: 'What should I do if there is an issue with my parcel?',
      answer:
        "If you encounter any issues with your parcel, such as damage during transit or missing items, please document the situation with clear photos and contact our support team right away. We'll work diligently to resolve the issue and ensure a fair and satisfactory outcome for all parties involved.",
    },
    {
      question: 'Is it free to list an item?',
      answer:
        'Yes, listing an item on TechOut is absolutely free! We want to make it easy for you to showcase your tech products without any upfront costs. ',
    },
    {
      question: 'What’s the catch?',
      answer:
        "There's no catch! TechOut is committed to providing a transparent and user-friendly marketplace for tech enthusiasts. We generate revenue through nominal transaction fees when a sale is successfully completed. Our focus is on creating a seamless and secure platform for buyers and sellers.",
    },
    {
      question: 'What should I do if I find a bug with the app?',
      answer:
        'We appreciate your vigilance! If you encounter any bugs or issues with the app, please report them to our technical support team. You can do this through the app itself or by reaching out to [insert contact details for technical support].',
    },
    {
      question: 'If I have a problem, where can I go for help?',
      answer:
        'For assistance with any issues or concerns, our dedicated support team is ready to help. You can contact them through the app or visit our Help Center on the website for additional resources and guidance.',
    },
    {
      question: 'Why can’t I share my contact details?',
      answer:
        "To ensure a secure and trustworthy environment, we discourage the sharing of contact details within the platform. Communication is facilitated through the app's messaging system, providing an added layer of privacy and security for all users, and we ask all our users to refrain from sharing any personal information or contact details.",
    },
    {
      question: 'What if I don’t see an item that I would like to buy?',
      answer:
        "If you can't find a specific item, try using different keywords or check back later. Our marketplace is dynamic and growing, and new listings can be added any time. In time, we’re planning to introduce a feature for you to set up alerts for specific searches to be notified when matching items become available.",
    },
    {
      question:
        'What if there is no category available for an item I would like to sell?',
      answer:
        "If you don't see a suitable category for your item, please contact our support team and we'll advise on the best course action. We’re planning on adding lots of new categories to the app in the future too!",
    },
    {
      question: 'How can I get more people to view my listings?',
      answer:
        'To increase visibility, ensure your listings have clear, high-quality photos and detailed, accurate descriptions. You can try using our handy MarketMate to help with coming up with good descriptions for your listings.  Additionally, you can boost your item’s exposure and even further promote them on social media through our additional boosting packages. Take a look at our tiers here and get more eyes on your tech!',
    },
    {
      question: 'What are some tips for a good listing?',
      answer:
        "Use high-quality photos that showcase your item from multiple angles.\nWrite a detailed and accurate description, highlighting key features and specifications.\nSet a fair and competitive price.\nProvide clear information about the item's condition, including any wear or damage.\nRespond promptly to buyer inquiries and maintain open communication.",
    },
    {
      question: 'How do I speak with an actual person at TechOut?',
      answer:
        "We value your connection with us! To speak with a human at TechOut, you can reach our customer support team through the app's Help Center or by visiting our website's Contact Us page. Our dedicated support heroes are ready to assist you with any questions or concerns you may have.",
    },
    {
      question: 'Where is TechOut available?',
      answer:
        'Currently, TechOut is designed to connect tech enthusiasts in the United Kingdom only. But we’re planning to expand to many other countries in the future too. If you’re not from the UK, we hope to be with you soon!',
    },
    {
      question: 'Can I ship outside of the UK?',
      answer:
        'Currently, we don’t offer shipping to countries outside of the UK. Watch this space as we’re working to implement this soon!',
    },
    {
      question: 'What happens if I do get scammed?',
      answer:
        'We have many preventative measures in place to make TechOut as scam-free as possible. However, in the small chance that a scam happens, we’re here to help. Your security is our priority, and we take reports of scams seriously. If you believe you have been scammed, please contact our support team immediately. Provide as much detail as possible, including screenshots and any communication with the other party. We will investigate the issue thoroughly and take appropriate action to resolve the situation. Additionally, if payment was involved, you may want to contact your payment provider or financial institution to report the incident.',
    },
    {
      question: 'Why should I use TechOut over alternative marketplaces?',
      answer:
        "Why settle for the ordinary when you can embrace the extraordinary with TechOut? We're not just a marketplace; we're more than that. With so much more to come, this is the perfect time to join the TechOut community!",
    },
    {
      question: 'What if I fall in love with TechOut?',
      answer:
        'Well, well, it seems Cupid has upgraded to arrows of Wi-Fi signals! Falling in love with TechOut is perfectly normal. We promise not to break your heart; instead, we\'ll keep your tech desires satisfied and your digital romance alive. Prepare for a long-term commitment to all things tech and a relationship status that says, "In a committed relationship with TechOut."',
    },
    {
      question: 'Will TechOut take over the whole world?',
      answer:
        "World domination might be a bit much, but we're definitely on a mission to spread tech love far and wide. Our goal is to connect tech enthusiasts globally, one gadget at a time. But, you never know…",
    },
    {
      question: 'Who is The Technician?',
      answer: 'No idea.',
    },
  ];

  // Renders
  function renderHeader() {
    return (
      <View>
        <ButtonWithIcon
          icon={imagePath.icArrowLeft}
          onPress={() => navigation.goBack()}
          buttonContainerStyle={styles.backArrow}
          label={strings.FAQs}
        />
      </View>
    );
  }

  // function renderHelpPortal() {
  //   return (
  //     <ScrollView
  //       showsVerticalScrollIndicator={false}
  //       style={styles.helpPortal}>
  //       {faqs.map((faq, index) => (
  //         <View key={index} style={styles.faqItem}>
  //           <Text style={styles.faqQuestion}>{faq.question}</Text>
  //           {faq.question ===
  //           'Why do I need to verify myself with an ID to use TechOut? ' ? (
  //             <>
  //               <Text style={styles.faqAnswer}>
  //                 <Text style={{fontWeight: 'bold'}}>
  //                   Your security is our priority!
  //                 </Text>
  //                 {'\n\n'}
  //                 At TechOut, your safety and the trust you place in us are of
  //                 utmost importance. We’re committed to creating a secure and
  //                 reliable environment for all our users. Verifying your
  //                 identity helps us achieve this goal by safeguarding you from
  //                 potential scams and ensuring a positive experience throughout
  //                 your journey on our platform.
  //                 {'\n\n'}
  //                 <Text style={{fontWeight: 'bold'}}>
  //                   Rest assured that we handle your personal information with
  //                   the utmost care and in accordance with industry standards
  //                   and regulations. Our verification process is designed to
  //                   ensure your privacy at all times; for more information go to{' '}
  //                 </Text>
  //                 <Text
  //                   style={{color: 'blue', textDecorationLine: 'underline'}}
  //                   onPress={() =>
  //                     Linking.openURL('https://www.veriff.com/privacy-notice')
  //                   }>
  //                   {' '}
  //                   https://www.veriff.com/privacy-notice
  //                 </Text>
  //                 .
  //               </Text>
  //             </>
  //           ) : faq.question === 'What are some tips for a good listing?' ? (
  //             faq.answer.split('\n').map((tip, tipIndex) => (
  //               <Text key={tipIndex} style={styles.faqAnswer}>
  //                 • {tip}
  //               </Text>
  //             ))
  //           ) : (
  //             <Text style={styles.faqAnswer}>{faq.answer}</Text>
  //           )}
  //           {index !== faqs.length - 1 && (
  //             <LineDivider lineStyle={styles.lineDivider} />
  //           )}
  //         </View>
  //       ))}
  //     </ScrollView>
  //   );
  // }

  function renderHelpPortal() {
    return (
      <ScrollView style={{flex: 1}}>
        <List.Section>
          {faqs.map((faq, index) => (
            <List.Accordion
              left={props => <Text style={{color: 'black'}}> *</Text>}
              right={props => ''}
              key={index}
              title={<Text style={{color: 'black'}}>{faq.question} </Text>}
              id={index.toString()} // required for accessibility
              style={{borderBottomWidth: 0.3, borderBottomColor: '#000'}}
              titleNumberOfLines={2}>
              <List.Item
                title={
                  <Text style={{color: colors.mainRed}}>{faq.answer}</Text>
                }
                titleNumberOfLines={10} // Set maximum number of lines to display
              />
            </List.Accordion>
          ))}
        </List.Section>
      </ScrollView>
    );
  }

  return (
    <SafeAreaView style={styles.container}>
      {renderHeader()}
      {renderHelpPortal()}
    </SafeAreaView>
  );
};

export default Help;

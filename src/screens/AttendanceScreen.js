import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Dimensions,
  Animated,
} from 'react-native';
import { useTheme } from '../theme/ThemeContext';

// Mock QR scanner component since we can't use actual camera
const QRScanner = ({ onScan }) => {
  const theme = useTheme();
  const [scanning, setScanning] = useState(true);
  
  // Animation for scanner frame
  const scanAnim = React.useRef(new Animated.Value(0)).current;
  
  useEffect(() => {
    // Create scanning animation
    Animated.loop(
      Animated.sequence([
        Animated.timing(scanAnim, {
          toValue: 1,
          duration: 1500,
          useNativeDriver: false,
        }),
        Animated.timing(scanAnim, {
          toValue: 0,
          duration: 1500,
          useNativeDriver: false,
        }),
      ])
    ).start();
    
    // Simulate QR code detection after 3 seconds
    const timer = setTimeout(() => {
      setScanning(false);
      onScan('CLASSROOM_ID_123');
    }, 3000);
    
    return () => clearTimeout(timer);
  }, []);
  
  const borderColor = scanAnim.interpolate({
    inputRange: [0, 1],
    outputRange: [theme.colors.primary, theme.colors.secondary]
  });
  
  return (
    <View style={styles.scannerContainer}>
      <Animated.View
        style={[
          styles.scanFrame,
          {
            borderColor: borderColor,
            borderWidth: 3,
            borderRadius: 20,
          },
        ]}
      >
        {scanning ? (
          <View style={styles.scannerContent}>
            <Text style={[styles.scannerText, { color: theme.colors.text }]}>
              Scanning...
            </Text>
          </View>
        ) : (
          <View style={styles.scannerContent}>
            <Text style={[styles.scannerText, { color: theme.colors.success }]}>
              QR Code Detected!
            </Text>
          </View>
        )}
      </Animated.View>
    </View>
  );
};

const AttendanceScreen = ({ navigation }) => {
  const theme = useTheme();
  const [scanned, setScanned] = useState(false);
  const [processing, setProcessing] = useState(false);
  const [success, setSuccess] = useState(false);
  
  const handleScan = (data) => {
    setScanned(true);
    setProcessing(true);
    
    // Simulate processing
    setTimeout(() => {
      setProcessing(false);
      setSuccess(true);
    }, 2000);
  };
  
  return (
    <View style={[styles.container, { backgroundColor: theme.colors.background }]}>
      <View style={styles.header}>
        <TouchableOpacity 
          style={styles.backButton}
          onPress={() => navigation.goBack()}
        >
          <Text style={{ fontSize: 24 }}>←</Text>
        </TouchableOpacity>
        <Text style={[styles.headerTitle, { color: theme.colors.text }]}>
          Mark Attendance
        </Text>
        <View style={{ width: 40 }} />
      </View>
      
      <View style={styles.content}>
        {!success ? (
          <>
            <Text style={[styles.instruction, { color: theme.colors.textSecondary }]}>
              {processing 
                ? "Processing attendance..." 
                : "Align QR code to mark attendance"}
            </Text>
            
            {!scanned && <QRScanner onScan={handleScan} />}
            
            {processing && (
              <View style={styles.processingContainer}>
                <Text style={[styles.processingText, { color: theme.colors.primary }]}>
                  Verifying your attendance...
                </Text>
              </View>
            )}
          </>
        ) : (
          <View style={styles.successContainer}>
            <Text style={{ fontSize: 70 }}>✅</Text>
            <Text style={[styles.successTitle, { color: theme.colors.success }]}>
              Attendance Marked!
            </Text>
            <Text style={[styles.successInfo, { color: theme.colors.textSecondary }]}>
              Successfully checked in to Data Structures class
            </Text>
            <Text style={[styles.successTime, { color: theme.colors.textSecondary }]}>
              {new Date().toLocaleTimeString()}
            </Text>
            
            <TouchableOpacity
              style={[
                styles.doneButton,
                { 
                  backgroundColor: theme.colors.primary,
                  borderRadius: theme.borderRadius.md,
                }
              ]}
              onPress={() => navigation.navigate('Home')}
            >
              <Text style={styles.doneButtonText}>Done</Text>
            </TouchableOpacity>
          </View>
        )}
      </View>
    </View>
  );
};

const { width } = Dimensions.get('window');
const scannerSize = width * 0.7;

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingTop: 20,
    paddingBottom: 20,
  },
  backButton: {
    width: 40,
    height: 40,
    justifyContent: 'center',
    alignItems: 'center',
  },
  headerTitle: {
    fontSize: 20,
    fontWeight: 'bold',
  },
  content: {
    flex: 1,
    alignItems: 'center',
    paddingHorizontal: 20,
  },
  instruction: {
    fontSize: 16,
    marginBottom: 40,
    textAlign: 'center',
  },
  scannerContainer: {
    width: scannerSize,
    height: scannerSize,
    justifyContent: 'center',
    alignItems: 'center',
  },
  scanFrame: {
    width: '100%',
    height: '100%',
    justifyContent: 'center',
    alignItems: 'center',
  },
  scannerContent: {
    alignItems: 'center',
  },
  scannerText: {
    fontSize: 16,
    marginTop: 10,
  },
  processingContainer: {
    marginTop: 40,
    alignItems: 'center',
  },
  processingText: {
    fontSize: 18,
    fontWeight: '500',
  },
  successContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingBottom: 100,
  },
  successTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    marginTop: 20,
    marginBottom: 10,
  },
  successInfo: {
    fontSize: 16,
    textAlign: 'center',
    marginBottom: 5,
  },
  successTime: {
    fontSize: 14,
    marginBottom: 40,
  },
  doneButton: {
    paddingVertical: 12,
    paddingHorizontal: 40,
  },
  doneButtonText: {
    color: 'white',
    fontSize: 16,
    fontWeight: 'bold',
  },
});

export default AttendanceScreen;
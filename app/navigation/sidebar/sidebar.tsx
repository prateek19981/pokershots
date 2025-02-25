import React, { useEffect, useState } from 'react';
import { View, ScrollView, TouchableOpacity, Text, StyleSheet, Dimensions, Animated } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import Icon from 'react-native-vector-icons/MaterialIcons';
import { MORE_INFO_MODAL_CONFIG, DEFAULT_SCREEN } from './sidebar.constants';
import { colors } from '@poker-shots/theme';

const { height } = Dimensions.get('window');

const Sidebar = ({  }) => {
  const navigation = useNavigation();
  const [expanded, setExpanded] = useState({});
  const [selectedItem, setSelectedItem] = useState('');

  useEffect(() => {
    const defaultSection = MORE_INFO_MODAL_CONFIG.find((section) =>
      section.items?.some((item) => item.title === DEFAULT_SCREEN.title)
    );

    if (defaultSection) {
      setExpanded((prev) => ({
        ...prev,
        [defaultSection.section]: true,
      }));
    }
    navigation.navigate(DEFAULT_SCREEN.navigationParams.screen, DEFAULT_SCREEN.navigationParams.params);
  }, []);

  const handlePress = (section) => {
    setExpanded((prev) => ({
      ...prev,
      [section]: !prev[section],
    }));
  };

  const handleNavigation = (item) => {
    if (!item.navigationParams || !item.navigationParams.screen) {
      console.error('Navigation parameters missing for', item.title);
      return;
    }

    setSelectedItem(item.title);
    navigation.navigate(item.navigationParams.screen, item.navigationParams.params);
  };

  return (
    <View style={styles.sidebarContainer}>
      <ScrollView contentContainerStyle={styles.scrollContent}>
        <View style={styles.logoContainer}>
          <Text style={styles.logoText}>PokerShots</Text>
        </View>

        {MORE_INFO_MODAL_CONFIG.map((section) => {
          if (section.navigationParams) {
            return (
              <TouchableOpacity
                key={section.section}
                style={styles.section}
                onPress={() => handleNavigation(section)}
              >
                {section.IconComponent && <section.IconComponent style={styles.icon} />}
                <Text style={styles.sectionText}>{section.section}</Text>
              </TouchableOpacity>
            );
          }

          // If the section is expandable
          const isExpandable = section.items?.length > 1;
          const isExpanded = expanded[section.section];

          return (
            <View key={section.section}>
              <TouchableOpacity
                style={styles.section}
                onPress={() => isExpandable && handlePress(section.section)}
              >
                {section.IconComponent && <section.IconComponent style={styles.icon} />}
                <Text style={styles.sectionText}>{section.section}</Text>

                {isExpandable && (
                  <Animated.View
                    style={[styles.arrowContainer, { transform: [{ rotate: isExpanded ? '180deg' : '0deg' }] }]}
                  >
                    <Icon name="keyboard-arrow-down" size={20} color="#000" />
                  </Animated.View>
                )}
              </TouchableOpacity>

              {isExpandable && isExpanded &&
                section.items.map((item) => (
                  <TouchableOpacity
                    key={item.title}
                    style={[styles.menuItem, selectedItem === item.title && styles.activeItem]}
                    onPress={() => handleNavigation(item)}
                  >
                    {item.IconComponent && <item.IconComponent style={styles.icon} />}
                    <Text
                      style={[styles.menuItemText, selectedItem === item.title && styles.activeItemText]}
                    >
                      {item.title}
                    </Text>
                  </TouchableOpacity>
                ))}
            </View>
          );
        })}
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  sidebarContainer: {
    width: '100%',
    maxWidth: 300,
    height: height,
    backgroundColor: '#F8F9FB',
    paddingVertical: 20,
    paddingHorizontal: 15,
  },
  scrollContent: {
    flexGrow: 1,
  },
  logoContainer: {
    alignItems: 'center',
    marginBottom: 20,
  },
  logoText: {
    fontSize: 20,
    fontWeight: 'bold',
    color: colors.palette.blue67,
  },
  section: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: 12,
    paddingHorizontal: 10,
  },
  sectionText: {
    fontSize: 16,
    fontWeight: '600',
    flex: 1,
    marginLeft: 10,
  },
  arrowContainer: {
    marginLeft: 8,
  },
  menuItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 10,
    paddingLeft: 35,
    borderRadius: 8,
  },
  activeItem: {
    backgroundColor: '#002D62',
  },
  menuItemText: {
    fontSize: 14,
    marginLeft: 10,
  },
  activeItemText: {
    color: '#fff',
    fontWeight: '600',
  },
  icon: {
    width: 20,
    height: 20,
  },
});

export default Sidebar;

import { styles } from './sidebar.styles';
import { SidebarSection } from './sidebar.constants'
import { colors } from '@poker-shots/theme'

export const getSectionStyles = ({ isExpandable, isExpanded, isSectionActive }) => [
    styles.section,
    isExpandable && isExpanded && styles.expandedSection,
    isSectionActive && !isExpandable && styles.activeSection,
    isExpandable && isExpanded && styles.expandableSection,
  ];
  
  export const getSectionIconColor = ({ isExpandable, isSectionActive, isExpandedSectionItemSelected }) => {
    if (!isExpandable) return isSectionActive ? colors.palette.white : colors.palette.grey646;
    return isExpandedSectionItemSelected ? colors.palette.blue04 : colors.palette.grey646;
  };
  
  export const getSectionTextStyles = ({ isExpandable, isSectionActive, isExpandedSectionItemSelected }) => [
    styles.sectionText,
    isSectionActive && !isExpandable && styles.activeSectionText,
    isExpandable && isExpandedSectionItemSelected && styles.activeExpandableSection,
  ];
  
  export const getSubmenuItemStyles = (isSelected) => [
    styles.menuItem,
    isSelected ? styles.activeSubmenu : styles.expandedItem,
  ];
  
  export const getSubmenuIconColor = (isSelected) => (isSelected ? colors.palette.white : colors.palette.grey646);
  
  export const getSubmenuTextStyles = (isSelected) => [styles.menuItemText, isSelected && styles.activeItemText];

  export const getSectionState = (
    section: SidebarSection,
    expanded: Record<string, boolean>,
    selectedItem: string,
    selectedSection: string
  ) => {
    return {
      isExpandable: section.items?.length > 1,
      isExpanded: expanded[section.section] || false,
      isSectionActive: selectedSection === section.section,
      isExpandedSectionItemSelected: section.items?.some((item) => item.title === selectedItem),
    };
  };
  
  
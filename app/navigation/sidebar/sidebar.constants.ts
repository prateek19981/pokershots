import { SVGS } from '../../assets/svgs'
import React from 'react'

// Define TypeScript interfaces
export interface SidebarItem {
  title: string
  IconComponent?: React.FC<any>
  section?: string
  navigationParams?: { screen: string; params?: { tabName?: string } }
}

export interface SidebarSection {
  section: string
  IconComponent?: React.FC<any>
  items?: SidebarItem[]
  navigationParams?: { screen: string; params?: { tabName?: string } }
}

export const DEFAULT_SCREEN: SidebarItem = {
  title: 'PokerShotHome',
  IconComponent: SVGS.Weboverview,
  section: 'Overview',
  navigationParams: { screen: 'PokerShotHome', params: { tabName: 'CASH_GAME' } }
}

// Sidebar menu items
export const SIDEBAR_MENU_ITEMS: SidebarSection[] = [
  DEFAULT_SCREEN,
  {
    section: 'Insights',
    IconComponent: SVGS.WebDefaultIcon,
    items: [
      {
        title: 'Opponents',
        IconComponent: SVGS.OpponentsIcon,
        navigationParams: { screen: 'InsightsScreen', params: { tabName: 'opponents' } }
      },
      {
        title: 'Performance Analysis',
        IconComponent: SVGS.PerfAnalysisIcon,
        navigationParams: { screen: 'InsightsScreen', params: { tabName: 'performanceAnalysis' } }
      },
      {
        title: 'Search Opponents',
        IconComponent: SVGS.SearchOpponentsIcon,
        navigationParams: { screen: 'SearchAndCompare' }
      }
    ]
  },
  {
    section: 'Study Zone',
    IconComponent: SVGS.WebDefaultIcon,
    items: [
      { title: 'EV Chart', IconComponent: SVGS.EvChartIcon, navigationParams: { screen: 'EvChartsScreen' } },
      {
        title: 'Pre-Flop Ranges',
        IconComponent: SVGS.PreflopIcon,
        navigationParams: { screen: 'PreflopRange' }
      },
      {
        title: 'Analyse Tagged Hands',
        IconComponent: SVGS.AnalyseTaggedHandIcon,
        navigationParams: { screen: 'AnalyseTaggedHandsScreen' }
      },
      {
        title: 'Odds Calculator',
        IconComponent: SVGS.OddsCalculatorIcon,
        navigationParams: { screen: 'OddsCalculator' }
      }
    ]
  },
  {
    section: 'FAQ’s',
    IconComponent: SVGS.WebDefaultIcon,
    navigationParams: { screen: 'FAQScreen', params: { tabName: 'faq' } }
  }
]

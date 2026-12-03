import data from '../data/portfolio.json'
import type { PortfolioData } from '../types/portfolio'

const portfolio = data as PortfolioData

/** Single access point for all portfolio content. Edit src/data/portfolio.json to update the site. */
export function usePortfolio(): PortfolioData {
  return portfolio
}

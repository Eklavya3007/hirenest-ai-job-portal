'use client'

import { useState, useMemo } from 'react'
import { motion } from 'framer-motion'
import {
  BarChart,
  Bar,
  LineChart,
  Line,
  RadarChart,
  Radar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
  Cell,
  PieChart,
  Pie,
} from 'recharts'
import { Card } from '@/components/ui/card'
import { Button } from '@/components/ui/button'

interface AnalysisData {
  id: string
  summary: string
  atsScore: number
  overallScore: number
  impactScore: number
  formatScore: number
  keyHighlights: string[]
  skills: any[]
  experience: any[]
  strengths: string[]
  weaknesses: string[]
  missingSkills: string[]
  suggestedImprovements: any[]
  formatIssues: string[]
  actionableRecommendations: any[]
  keywords: string[]
  missingKeywords: string[]
  competitivenessScore: number
  industryBenchmark: any
}

type TabType = 'overview' | 'ats' | 'skills' | 'experience' | 'format' | 'recommendations'

export function ResumeAnalysisPremium({ analysis }: { analysis: AnalysisData }) {
  const [activeTab, setActiveTab] = useState<TabType>('overview')

  const tabs: { id: TabType; label: string; icon: string }[] = [
    { id: 'overview', label: 'Overview', icon: '📊' },
    { id: 'ats', label: 'ATS Optimization', icon: '🎯' },
    { id: 'skills', label: 'Skills Analysis', icon: '⭐' },
    { id: 'experience', label: 'Experience', icon: '💼' },
    { id: 'format', label: 'Formatting', icon: '📄' },
    { id: 'recommendations', label: 'Recommendations', icon: '💡' },
  ]

  const scoreData = [
    { name: 'ATS', value: analysis.atsScore },
    { name: 'Overall', value: analysis.overallScore },
    { name: 'Impact', value: analysis.impactScore },
    { name: 'Format', value: analysis.formatScore },
  ]

  const radarData = [
    { category: 'ATS', value: analysis.atsScore },
    { category: 'Impact', value: analysis.impactScore },
    { category: 'Format', value: analysis.formatScore },
    { category: 'Completeness', value: Math.min(100, (analysis.experience.length + analysis.education.length) * 20) },
    { category: 'Competitiveness', value: analysis.competitivenessScore },
  ]

  const getScoreColor = (score: number) => {
    if (score >= 80) return '#10b981'
    if (score >= 60) return '#f59e0b'
    return '#ef4444'
  }

  return (
    <div className="space-y-6">
      {/* Tab Navigation */}
      <motion.div
        className="flex flex-wrap gap-2 border-b border-border/30 pb-4"
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.3 }}
      >
        {tabs.map((tab) => (
          <motion.button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            className={`px-4 py-2 rounded-lg font-medium transition-all ${
              activeTab === tab.id
                ? 'bg-gradient-to-r from-primary to-purple-500 text-primary-foreground shadow-lg shadow-primary/50'
                : 'text-muted-foreground hover:text-foreground hover:bg-muted/50'
            }`}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            <span className="mr-2">{tab.icon}</span>
            {tab.label}
          </motion.button>
        ))}
      </motion.div>

      {/* Content Sections */}
      <motion.div
        key={activeTab}
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -10 }}
        transition={{ duration: 0.3 }}
      >
        {activeTab === 'overview' && <OverviewTab analysis={analysis} scoreData={scoreData} radarData={radarData} />}
        {activeTab === 'ats' && <ATSTab analysis={analysis} />}
        {activeTab === 'skills' && <SkillsTab analysis={analysis} />}
        {activeTab === 'experience' && <ExperienceTab analysis={analysis} />}
        {activeTab === 'format' && <FormatTab analysis={analysis} />}
        {activeTab === 'recommendations' && <RecommendationsTab analysis={analysis} />}
      </motion.div>
    </div>
  )
}

function OverviewTab({ analysis, scoreData, radarData }: any) {
  return (
    <div className="space-y-6">
      {/* Summary */}
      <Card className="p-6 bg-gradient-to-br from-primary/10 to-purple-500/10 border-primary/30">
        <h3 className="text-xl font-semibold mb-3 text-foreground">Professional Summary</h3>
        <p className="text-muted-foreground leading-relaxed">{analysis.summary}</p>
      </Card>

      {/* Score Overview */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <Card className="p-6 bg-card/50 border-primary/20">
          <h3 className="text-lg font-semibold mb-4 text-foreground">Score Breakdown</h3>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={scoreData}>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(124, 58, 237, 0.1)" />
              <XAxis dataKey="name" stroke="#888" />
              <YAxis stroke="#888" />
              <Tooltip
                contentStyle={{
                  backgroundColor: 'rgba(15, 23, 42, 0.9)',
                  border: '1px solid rgba(124, 58, 237, 0.3)',
                  borderRadius: '8px',
                }}
              />
              <Bar dataKey="value" fill="#7c3aed" radius={[8, 8, 0, 0]}>
                {scoreData.map((entry: any) => (
                  <Cell key={`cell-${entry.name}`} fill={getScoreColor(entry.value)} />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </Card>

        <Card className="p-6 bg-card/50 border-primary/20">
          <h3 className="text-lg font-semibold mb-4 text-foreground">Resume Radar</h3>
          <ResponsiveContainer width="100%" height={300}>
            <RadarChart data={radarData}>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(124, 58, 237, 0.1)" />
              <PolarAngleAxis dataKey="category" stroke="#888" />
              <PolarRadiusAxis stroke="#888" />
              <Radar name="Score" dataKey="value" stroke="#7c3aed" fill="#7c3aed" fillOpacity={0.5} />
              <Tooltip
                contentStyle={{
                  backgroundColor: 'rgba(15, 23, 42, 0.9)',
                  border: '1px solid rgba(124, 58, 237, 0.3)',
                  borderRadius: '8px',
                }}
              />
            </RadarChart>
          </ResponsiveContainer>
        </Card>
      </div>

      {/* Key Highlights */}
      <Card className="p-6 bg-card/50 border-primary/20">
        <h3 className="text-lg font-semibold mb-4 text-foreground">Key Highlights</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          {analysis.keyHighlights.map((highlight: string, idx: number) => (
            <motion.div
              key={idx}
              className="p-3 bg-gradient-to-r from-primary/10 to-purple-500/10 rounded-lg border border-primary/20"
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: idx * 0.1 }}
            >
              <div className="flex items-start gap-2">
                <span className="text-primary text-xl">✓</span>
                <p className="text-sm text-foreground">{highlight}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </Card>

      {/* Strengths & Weaknesses */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <Card className="p-6 bg-card/50 border-green-500/20">
          <h3 className="text-lg font-semibold mb-4 text-green-500">Strengths</h3>
          <ul className="space-y-2">
            {analysis.strengths.map((strength: string, idx: number) => (
              <li key={idx} className="flex items-start gap-2 text-sm text-foreground">
                <span className="text-green-500 mt-1">●</span>
                <span>{strength}</span>
              </li>
            ))}
          </ul>
        </Card>

        <Card className="p-6 bg-card/50 border-red-500/20">
          <h3 className="text-lg font-semibold mb-4 text-red-500">Areas for Improvement</h3>
          <ul className="space-y-2">
            {analysis.weaknesses.map((weakness: string, idx: number) => (
              <li key={idx} className="flex items-start gap-2 text-sm text-foreground">
                <span className="text-red-500 mt-1">●</span>
                <span>{weakness}</span>
              </li>
            ))}
          </ul>
        </Card>
      </div>
    </div>
  )
}

function ATSTab({ analysis }: any) {
  const keywordColumns = Math.ceil(analysis.keywords.length / 3)

  return (
    <div className="space-y-6">
      <Card className="p-6 bg-gradient-to-br from-cyan-500/10 to-blue-500/10 border-cyan-500/30">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-2xl font-bold text-foreground">ATS Score: {analysis.atsScore}/100</h3>
          <div className="w-24 h-24 flex items-center justify-center">
            <div
              className="w-20 h-20 rounded-full flex items-center justify-center text-2xl font-bold text-foreground"
              style={{
                background: `conic-gradient(${getScoreColor(analysis.atsScore)} ${analysis.atsScore * 3.6}deg, rgba(124, 58, 237, 0.1) 0deg)`,
                border: `2px solid ${getScoreColor(analysis.atsScore)}`,
              }}
            >
              {analysis.atsScore}%
            </div>
          </div>
        </div>
        <p className="text-muted-foreground">{analysis.atsExplanation}</p>
      </Card>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <Card className="p-6 bg-card/50 border-primary/20">
          <h4 className="font-semibold text-foreground mb-4">✓ Keywords Found ({analysis.keywords.length})</h4>
          <div className="flex flex-wrap gap-2">
            {analysis.keywords.map((keyword: string, idx: number) => (
              <span
                key={idx}
                className="px-3 py-1 bg-green-500/20 text-green-500 text-sm rounded-full border border-green-500/30"
              >
                {keyword}
              </span>
            ))}
          </div>
        </Card>

        <Card className="p-6 bg-card/50 border-primary/20">
          <h4 className="font-semibold text-foreground mb-4">✗ Missing Keywords ({analysis.missingKeywords.length})</h4>
          <div className="flex flex-wrap gap-2">
            {analysis.missingKeywords.map((keyword: string, idx: number) => (
              <span
                key={idx}
                className="px-3 py-1 bg-red-500/20 text-red-500 text-sm rounded-full border border-red-500/30"
              >
                {keyword}
              </span>
            ))}
          </div>
        </Card>
      </div>
    </div>
  )
}

function SkillsTab({ analysis }: any) {
  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <Card className="p-6 bg-card/50 border-primary/20">
          <h3 className="text-lg font-semibold mb-4 text-foreground">Skills Identified</h3>
          <div className="space-y-3">
            {analysis.skills.slice(0, 10).map((skill: any, idx: number) => (
              <div key={idx} className="p-3 bg-muted/50 rounded-lg">
                <div className="flex items-center justify-between mb-1">
                  <span className="font-medium text-foreground">{skill.name}</span>
                  <span className="text-xs px-2 py-1 bg-primary/20 text-primary rounded">{skill.level}</span>
                </div>
                <p className="text-xs text-muted-foreground">{skill.relevance}</p>
              </div>
            ))}
          </div>
        </Card>

        <Card className="p-6 bg-card/50 border-primary/20">
          <h3 className="text-lg font-semibold mb-4 text-foreground">Skills to Develop</h3>
          <div className="space-y-2">
            {analysis.missingSkills.map((skill: string, idx: number) => (
              <motion.div
                key={idx}
                className="p-3 bg-yellow-500/10 border border-yellow-500/30 rounded-lg text-sm text-foreground"
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: idx * 0.05 }}
              >
                <div className="flex items-start gap-2">
                  <span className="text-yellow-500 mt-0.5">→</span>
                  <span>{skill}</span>
                </div>
              </motion.div>
            ))}
          </div>
        </Card>
      </div>
    </div>
  )
}

function ExperienceTab({ analysis }: any) {
  return (
    <div className="space-y-6">
      <Card className="p-6 bg-card/50 border-primary/20">
        <h3 className="text-lg font-semibold mb-4 text-foreground">Experience Analysis</h3>
        <div className="space-y-4">
          {analysis.experience.map((exp: any, idx: number) => (
            <motion.div
              key={idx}
              className="p-4 bg-muted/50 rounded-lg border-l-4 border-primary"
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: idx * 0.1 }}
            >
              <div className="font-semibold text-foreground">{exp.title}</div>
              <div className="text-sm text-muted-foreground">{exp.company}</div>
              <div className="mt-2 text-sm text-foreground italic">{exp.impact}</div>
            </motion.div>
          ))}
        </div>
      </Card>

      <Card className="p-6 bg-card/50 border-primary/20">
        <h3 className="text-lg font-semibold mb-4 text-foreground">Education</h3>
        <div className="space-y-3">
          {analysis.education.map((edu: any, idx: number) => (
            <div key={idx} className="p-3 bg-muted/50 rounded-lg">
              <div className="font-medium text-foreground">{edu.degree}</div>
              <div className="text-sm text-muted-foreground">{edu.institution}</div>
              <div className="text-xs text-primary mt-1">{edu.relevance}</div>
            </div>
          ))}
        </div>
      </Card>
    </div>
  )
}

function FormatTab({ analysis }: any) {
  return (
    <div className="space-y-6">
      <Card className="p-6 bg-gradient-to-br from-orange-500/10 to-red-500/10 border-orange-500/30">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-2xl font-bold text-foreground">Format Score: {analysis.formatScore}/100</h3>
        </div>
      </Card>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <Card className="p-6 bg-card/50 border-primary/20">
          <h3 className="text-lg font-semibold mb-4 text-foreground">Format Issues</h3>
          <ul className="space-y-2">
            {analysis.formatIssues.map((issue: string, idx: number) => (
              <li key={idx} className="flex items-start gap-2 text-sm text-foreground">
                <span className="text-red-500 mt-0.5">⚠</span>
                <span>{issue}</span>
              </li>
            ))}
          </ul>
        </Card>

        <Card className="p-6 bg-card/50 border-primary/20">
          <h3 className="text-lg font-semibold mb-4 text-foreground">Formatting Tips</h3>
          <ul className="space-y-2">
            {[
              'Keep margins between 0.5-1 inch',
              'Use consistent font (11-12pt)',
              'Limit resume to 1-2 pages',
              'Use clear section headings',
              'Maintain consistent spacing',
            ].map((tip, idx) => (
              <li key={idx} className="flex items-start gap-2 text-sm text-foreground">
                <span className="text-cyan-500 mt-0.5">✓</span>
                <span>{tip}</span>
              </li>
            ))}
          </ul>
        </Card>
      </div>
    </div>
  )
}

function RecommendationsTab({ analysis }: any) {
  return (
    <div className="space-y-6">
      <Card className="p-6 bg-gradient-to-br from-purple-500/10 to-pink-500/10 border-purple-500/30">
        <h3 className="text-lg font-semibold mb-4 text-foreground">Actionable Recommendations</h3>
        <div className="space-y-3">
          {analysis.actionableRecommendations.map((rec: any, idx: number) => (
            <motion.div
              key={idx}
              className="p-4 bg-muted/50 rounded-lg border-l-4 border-purple-500"
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: idx * 0.1 }}
            >
              <div className="font-semibold text-foreground">{rec.action}</div>
              <div className="text-sm text-muted-foreground mt-1">{rec.benefit}</div>
            </motion.div>
          ))}
        </div>
      </Card>

      <Card className="p-6 bg-gradient-to-br from-blue-500/10 to-cyan-500/10 border-blue-500/30">
        <h3 className="text-lg font-semibold mb-4 text-foreground">Suggested Improvements</h3>
        <div className="space-y-3">
          {analysis.suggestedImprovements.map((imp: any, idx: number) => (
            <div
              key={idx}
              className="p-4 bg-muted/50 rounded-lg border-l-4 border-blue-500"
            >
              <div className="flex items-start justify-between mb-2">
                <span className="font-semibold text-foreground">{imp.area}</span>
                <span className={`text-xs px-2 py-1 rounded ${
                  imp.priority === 'high' ? 'bg-red-500/20 text-red-500' :
                  imp.priority === 'medium' ? 'bg-yellow-500/20 text-yellow-500' :
                  'bg-green-500/20 text-green-500'
                }`}>
                  {imp.priority}
                </span>
              </div>
              <div className="text-sm text-muted-foreground">{imp.suggestion}</div>
            </div>
          ))}
        </div>
      </Card>
    </div>
  )
}

function getScoreColor(score: number) {
  if (score >= 80) return '#10b981'
  if (score >= 60) return '#f59e0b'
  return '#ef4444'
}

'use client'

export function ResumeAnalysisDisplay({ analysis, resumeId }: { analysis: any; resumeId: string }) {
  const skills = analysis.skills ? JSON.parse(analysis.skills) : []
  const missingSkills = analysis.missingSkills ? JSON.parse(analysis.missingSkills) : []

  const atsPercentage = analysis.atsScore || 0

  return (
    <div className="space-y-8">
      {/* ATS Score */}
      <div className="p-6 bg-card border rounded-lg">
        <h3 className="text-2xl font-bold mb-4">ATS Score</h3>
        <div className="mb-6">
          <div className="flex items-end gap-4">
            <div className="text-5xl font-bold text-primary">{atsPercentage}</div>
            <div className="text-lg text-muted-foreground">/100</div>
          </div>
          <div className="mt-4 w-full bg-muted rounded-full h-3 overflow-hidden">
            <div
              className="h-full bg-primary transition-all duration-500"
              style={{ width: `${atsPercentage}%` }}
            />
          </div>
        </div>
        {analysis.atsExplanation && (
          <div className="text-sm text-muted-foreground">{analysis.atsExplanation}</div>
        )}
      </div>

      {/* Professional Summary */}
      {analysis.summary && (
        <div className="p-6 bg-card border rounded-lg">
          <h3 className="text-xl font-bold mb-4">Professional Summary</h3>
          <p className="text-foreground leading-relaxed">{analysis.summary}</p>
        </div>
      )}

      {/* Skills Extracted */}
      {skills.length > 0 && (
        <div className="p-6 bg-card border rounded-lg">
          <h3 className="text-xl font-bold mb-4">Skills Identified</h3>
          <div className="flex flex-wrap gap-2">
            {skills.map((skill: string, index: number) => (
              <span key={index} className="px-3 py-1 bg-primary/10 text-primary rounded-full text-sm">
                {skill}
              </span>
            ))}
          </div>
        </div>
      )}

      {/* Missing Skills */}
      {missingSkills.length > 0 && (
        <div className="p-6 bg-card border rounded-lg border-amber-600/20">
          <h3 className="text-xl font-bold mb-4 text-amber-700">Recommended Skills to Develop</h3>
          <div className="space-y-2">
            {missingSkills.map((skill: string, index: number) => (
              <div key={index} className="flex items-center gap-3">
                <div className="w-2 h-2 rounded-full bg-amber-600"></div>
                <span className="text-sm text-foreground">{skill}</span>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Recommendations */}
      <div className="p-6 bg-primary/5 border border-primary/20 rounded-lg">
        <h3 className="text-lg font-bold mb-4 text-primary">AI Recommendations</h3>
        <ul className="space-y-3 text-sm">
          <li className="flex gap-3">
            <span className="text-primary">✓</span>
            <span>Use industry-standard keywords related to your target role</span>
          </li>
          <li className="flex gap-3">
            <span className="text-primary">✓</span>
            <span>Add quantifiable achievements and metrics to your experience</span>
          </li>
          <li className="flex gap-3">
            <span className="text-primary">✓</span>
            <span>Organize your resume with clear section headers</span>
          </li>
          <li className="flex gap-3">
            <span className="text-primary">✓</span>
            <span>Keep your resume to 1-2 pages for optimal ATS parsing</span>
          </li>
        </ul>
      </div>
    </div>
  )
}

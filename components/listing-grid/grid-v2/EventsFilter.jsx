"use client"

import { useState, useEffect } from "react"
import { supabase } from "@/lib/supabase"

const EventsFilter = ({ onCompanyChange, selectedCompany }) => {
  const [companiesData, setCompaniesData] = useState([])
  const [loading, setLoading] = useState(true)

  const fetchCompanies = async () => {
    try {
      setLoading(true)
      const { data: eventsData, error: eventError } = await supabase.from("event").select(`
          company (
            id,
            name
          )
        `)

      if (eventError) {
        console.error("Error loading companies:", eventError.message)
        return
      }

      // Create unique companies list
      const uniqueCompanies = Array.from(new Set(eventsData.map((event) => event.company?.name).filter(Boolean))).map(
        (name, index) => ({
          key: String(index + 1),
          value: name,
        }),
      )

      setCompaniesData([{ key: "0", value: "All" }, ...uniqueCompanies])
    } catch (error) {
      console.error("Unexpected error:", error)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchCompanies()
  }, [])

  return (
    <div className="mb-4">
      <div className="row align-items-center">
        <div className="col-md-6">
          <h4 className="mb-0">Event Listing</h4>
        </div>
        <div className="col-md-6">
          <div className="form-group mb-0">
            <label htmlFor="companyFilter" className="form-label">
              Filter by Company:
            </label>
            <select
              id="companyFilter"
              className="form-select"
              value={selectedCompany}
              onChange={(e) => onCompanyChange(e.target.value)}
              disabled={loading}
            >
              {companiesData.map((company) => (
                <option key={company.key} value={company.value}>
                  {company.value}
                </option>
              ))}
            </select>
          </div>
        </div>
      </div>
    </div>
  )
}

export default EventsFilter

"use client"

import { useState, useEffect } from "react"
import Image from "next/image"
import Link from "next/link"
import { supabase } from "@/lib/supabase"

const UpcomingEvents = () => {
  const [upcomingEvents, setUpcomingEvents] = useState([])
  const [loading, setLoading] = useState(true)

  const formatTimeTo12Hour = (timeString) => {
    if (!timeString) return ""
    const [hour, minute] = timeString.split(":")
    const date = new Date()
    date.setHours(Number.parseInt(hour, 10))
    date.setMinutes(Number.parseInt(minute, 10))

    const options = {
      hour: "numeric",
      minute: "2-digit",
      hour12: true,
    }

    return new Intl.DateTimeFormat("en-US", options).format(date)
  }

  const formatDate = (dateString) => {
    if (!dateString) return ""
    const date = new Date(dateString)
    return date.toLocaleDateString("en-US", {
      month: "2-digit",
      day: "2-digit",
      year: "numeric",
    })
  }

  const fetchUpcomingEvents = async () => {
    try {
      setLoading(true)
      const { data: eventsData, error: eventError } = await supabase
        .from("event")
        .select(`
          id,
          title, 
          description, 
          date, 
          lieu, 
          time, 
          entreprise_id, 
          company (
            id,
            name,
            categorie (
              id,
              name
            )
          ),
          event_type,
          event_link_url, 
          image_url
        `)
        .order("date", { ascending: true })

      if (eventError) {
        console.error("Error loading upcoming events:", eventError.message)
        return
      }

      // Filter upcoming events (future dates)
      const today = new Date()
      const upcoming = eventsData.filter((event) => {
        const eventDate = new Date(event.date)
        return eventDate > today
      })

      setUpcomingEvents(upcoming.slice(0, 5)) // Show only first 5 upcoming events
    } catch (error) {
      console.error("Unexpected error:", error)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchUpcomingEvents()
  }, [])

  if (loading) {
    return (
      <div className="mb-4">
        <h4 className="mb-3">Upcoming Events</h4>
        <div className="text-center py-3">
          <div className="spinner-border spinner-border-sm" role="status">
            <span className="sr-only">Loading...</span>
          </div>
        </div>
      </div>
    )
  }

  if (upcomingEvents.length === 0) {
    return (
      <div className="mb-4">
        <h4 className="mb-3">Upcoming Events</h4>
        <p className="text-muted">No upcoming events found.</p>
      </div>
    )
  }

  return (
    <div className="mb-4">
      <h4 className="mb-3">Upcoming Events</h4>
      <div className="row">
        {upcomingEvents.map((event) => (
          <div key={event.id} className="col-12 mb-3">
            <div className="card h-100">
              <div className="row g-0">
                <div className="col-md-4">
                  <Image
                    src={event.image_url || "/placeholder.svg?height=200&width=300&query=event"}
                    alt={event.title}
                    width={300}
                    height={200}
                    className="img-fluid rounded-start h-100 object-cover"
                  />
                </div>
                <div className="col-md-8">
                  <div className="card-body">
                    <div className="d-flex justify-content-between align-items-start mb-2">
                      <span className="badge bg-primary">{event.company?.categorie?.name || event.event_type}</span>
                    </div>
                    <h6 className="card-title">
                      <Link href={`/events/${event.id}`} className="text-decoration-none">
                        {event.title}
                      </Link>
                    </h6>
                    <div className="small text-muted mb-2">
                      <div className="d-flex align-items-center mb-1">
                        <i className="flaticon-calendar me-2"></i>
                        {formatDate(event.date)} - {formatTimeTo12Hour(event.time)}
                      </div>
                      <div className="d-flex align-items-center">
                        <i className="flaticon-pin me-2"></i>
                        {event.lieu}
                      </div>
                    </div>
                    {event.company && <small className="text-muted">Hosted by {event.company.name}</small>}
                  </div>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

export default UpcomingEvents

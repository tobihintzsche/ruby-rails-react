class Api::ClubsController < ApplicationController
  # Skip CSRF protection for API endpoints
  skip_before_action :verify_authenticity_token
  
  # GET /api/clubs
  def index
    @clubs = Club.all.includes(:league).order('leagues.tier ASC, clubs.name ASC')
    render json: @clubs.as_json(include: { league: { only: [:id, :name, :tier] } })
  end

  # GET /api/clubs/:id
  def show
    @club = Club.find(params[:id])
    render json: @club.as_json(include: { league: { only: [:id, :name, :tier] } })
  rescue ActiveRecord::RecordNotFound
    render json: { error: 'Club not found' }, status: :not_found
  end
end

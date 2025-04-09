class Club < ApplicationRecord
  belongs_to :league
  
  validates :name, presence: true, uniqueness: true
  validates :founded, presence: true, numericality: { only_integer: true }
  validates :city, presence: true
  validates :stadium, presence: true
end

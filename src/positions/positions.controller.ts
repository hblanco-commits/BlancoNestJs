import { Controller, Get, Post, Put, Delete, Body, Param, UseGuards, Request } from "@nestjs/common";
import { PositionsService } from './positions.service';
import { JwtAuthGuard } from "../auth/jwt-auth.guard";
import { Request as ExpressRequest } from 'express'; 


@Controller('positions')
export class PositionsController {
    constructor(private positionsService: PositionsService) {}

    // Get all positions (protected)
    @UseGuards(JwtAuthGuard)
    @Get()
    async getAll() {
        return this.positionsService.getAll();
    }

    // Get a single position by position_id (protected)
    @UseGuards(JwtAuthGuard)
    @Get(':position_id')
    async getOne(@Param('position_id') positionId: string) {
        return this.positionsService.findById(+positionId);
    }

    @UseGuards(JwtAuthGuard)
    @Post()
    async create(@Body() body: { position_code: string, position_name: string }, 
        @Request() req: ExpressRequest & { user: { id: number; username: string; role: string; } }
    ) {

        const user_id = req.user.id; 

        return this.positionsService.createPositions(body.position_code, body.position_name, user_id);
    }

    // Update position (protected)
    @UseGuards(JwtAuthGuard)
    @Put(':position_id')
    async update(@Param('position_id') positionId: string, @Body() body: { position_code?: string, position_name?: string }) {
        return this.positionsService.updatePositions(+positionId, body);
    }

    // Delete position (protected)
    @UseGuards(JwtAuthGuard)
    @Delete(':position_id')
    async remove(@Param('position_id') positionId: string) {
        return this.positionsService.deletePositions(+positionId);
    }
}
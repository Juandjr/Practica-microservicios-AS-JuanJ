import {
  Controller,
  Body,
  Delete,
  Get,
  Post,
  Put,
  Patch,
  Param,
} from '@nestjs/common';
import {
  ApiBody,
  ApiOperation,
  ApiParam,
  ApiResponse,
  ApiTags,
} from '@nestjs/swagger';
import { FacturaService } from './factura.service.js';

@Controller('facturas')
@ApiTags('facturas')
export class FacturaController {
  constructor(private readonly facturaService: FacturaService) {}

  @Get()
  @ApiOperation({ summary: 'Listar facturas' })
  listar() {
    return this.facturaService.listar();
  }

  @Get(':codigo')
  @ApiOperation({ summary: 'Consultar factura por código' })
  @ApiParam({ name: 'codigo', description: 'Código único de la factura' })
  @ApiResponse({ status: 404, description: 'Factura no encontrada' })
  consultar(@Param('codigo') codigo: string) {
    return this.facturaService.consultar(codigo);
  }

  @Post()
  @ApiOperation({ summary: 'Crear factura' })
  @ApiBody({
    schema: {
      type: 'object',
      required: [
        'codigo',
        'fecha',
        'cod_cliente',
        'total',
        'descuento',
        'iva',
        'total_a_pagar',
      ],
      properties: {
        codigo: { type: 'string', example: 'FAC-001' },
        fecha: { type: 'string', format: 'date-time' },
        cod_cliente: { type: 'integer', example: 1 },
        total: { type: 'number', example: 100 },
        descuento: { type: 'number', example: 0 },
        iva: { type: 'number', example: 15 },
        total_a_pagar: { type: 'number', example: 115 },
      },
    },
  })
  @ApiResponse({ status: 201, description: 'Factura creada' })
  @ApiResponse({ status: 409, description: 'El código de factura ya existe' })
  async crear(@Body() data: any) {
    await this.facturaService.crear(data);
    return 'Factura creada correctamente';
  }

  @Patch(':codigo')
  @ApiOperation({ summary: 'Actualizar factura' })
  @ApiParam({ name: 'codigo', description: 'Código único de la factura' })
  @ApiBody({
    schema: {
      type: 'object',
      properties: {
        fecha: { type: 'string', format: 'date-time' },
        cod_cliente: { type: 'integer' },
        total: { type: 'number' },
        descuento: { type: 'number' },
        iva: { type: 'number' },
        total_a_pagar: { type: 'number' },
      },
    },
  })
  @ApiResponse({ status: 404, description: 'Factura no encontrada' })
  async actualizar(@Param('codigo') codigo: string, @Body() data: any) {
    await this.facturaService.actualizar(codigo, data);
  }

  @Delete(':codigo')
  @ApiOperation({ summary: 'Eliminar factura' })
  @ApiParam({ name: 'codigo', description: 'Código único de la factura' })
  @ApiResponse({ status: 404, description: 'Factura no encontrada' })
  async eliminar(@Param('codigo') codigo: string) {
    await this.facturaService.eliminar(codigo);
  }

  @Post(':codigo/detalles')
  @ApiOperation({ summary: 'Agregar detalle a una factura' })
  @ApiParam({ name: 'codigo', description: 'Código único de la factura' })
  @ApiBody({
    schema: {
      type: 'object',
      required: ['cod_producto', 'cantidad'],
      properties: {
        cod_producto: { type: 'integer', example: 1 },
        cantidad: { type: 'integer', minimum: 1, example: 2 },
      },
    },
  })
  @ApiResponse({ status: 404, description: 'Factura o producto no encontrado' })
  agregarDetalle(@Param('codigo') codigo: string, @Body() data: any) {
    return this.facturaService.agregarDetalle(codigo, data);
  }

  @Delete(':codigo/detalles/:codigoDetalle')
  @ApiOperation({ summary: 'Eliminar detalle de una factura' })
  @ApiParam({ name: 'codigo', description: 'Código único de la factura' })
  @ApiParam({
    name: 'codigoDetalle',
    type: Number,
    description: 'Código del detalle',
  })
  eliminarDetalle(
    @Param('codigo') codigo: string,
    @Param('codigoDetalle') codigoDetalle: number,
  ) {
    return this.facturaService.eliminarDetalle(codigo, codigoDetalle);
  }

  @Patch(':codigo/detalles/:codigoDetalle')
  @ApiOperation({ summary: 'Actualizar detalle de una factura' })
  @ApiParam({ name: 'codigo', description: 'Código único de la factura' })
  @ApiParam({
    name: 'codigoDetalle',
    type: Number,
    description: 'Código del detalle',
  })
  @ApiBody({
    schema: {
      type: 'object',
      properties: {
        cod_producto: { type: 'integer' },
        cantidad: { type: 'integer', minimum: 1 },
      },
    },
  })
  actualizarDetalle(
    @Param('codigo') codigo: string,
    @Param('codigoDetalle') codigoDetalle: number,
    @Body() data: any,
  ) {
    return this.facturaService.actualizarDetalleFactura(
      codigo,
      codigoDetalle,
      data,
    );
  }
}
